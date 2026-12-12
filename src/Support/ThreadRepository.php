<?php

declare(strict_types=1);

namespace Siddiqar\FilamentConverse\Support;

use Filament\Facades\Filament;
use Illuminate\Contracts\Auth\Authenticatable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Laravel\Ai\Models\Conversation;
use Laravel\Converse\BotRegistrar;
use Laravel\Converse\Drivers\Web\ChatProps;
use Laravel\Converse\Drivers\Web\WebThreadSnapshot;
use Laravel\Converse\Drivers\Web\WebTranscript;
use Laravel\Converse\Enums\ThreadType;
use Laravel\Converse\Models\Thread as ThreadModel;
use Laravel\Converse\Thread;
use RuntimeException;
use Siddiqar\FilamentConverse\Dto\ThreadSummary;
use Siddiqar\FilamentConverse\Models\ConverseThread;
use Throwable;

/**
 * The Tenant- and User-scoped view of the Converse thread table and web chat payloads.
 *
 * @phpstan-type ChatPayload array{threadId: string, offset: int, endpoint: string, streamEndpoint: string, messages: list<array<string, mixed>>, interrupts: list<array<string, mixed>>, transcriptPath: string|null, capabilities: array<string, bool>, attachments: array{maxFiles: int, maxBytes: int, mimeTypes: list<string>}}
 */
final class ThreadRepository
{
    private readonly string $bot;

    private readonly string $connection;

    public function __construct(
        private readonly BotRegistrar $registrar,
        private readonly WebThreadSnapshot $snapshots,
        private readonly WebTranscript $transcript,
        private readonly Request $request,
    ) {
        $bot = config('filament-converse.bot');

        if (! is_string($bot) || trim($bot) === '') {
            throw new RuntimeException('Set "filament-converse.bot" to the Converse bot name.');
        }

        $this->bot = $bot;
        $this->connection = (string) config('filament-converse.connection', 'web');
    }

    public function channelFor(object $user): string
    {
        $type = $user instanceof Model ? $user->getMorphClass() : $user::class;
        $id = method_exists($user, 'getAuthIdentifier')
            ? $user->getAuthIdentifier()
            : ($user->id ?? null);

        if ($id === null) {
            throw new RuntimeException('The Converse web user has no identifier.');
        }

        return $type.':'.$id;
    }

    /**
     * @param  array<string, mixed>  $metadata
     */
    public function start(string $tenantId, string $userId, array $metadata = []): ?string
    {
        $user = $this->authenticatedUser();

        if (! $user instanceof Authenticatable || (string) $user->getAuthIdentifier() !== $userId) {
            return null;
        }

        $threadId = (string) Str::uuid7();

        $this->ensure(
            threadId: $threadId,
            tenantId: $tenantId,
            userId: $userId,
            channel: $this->channelFor($user),
            metadata: $metadata,
        );

        return $threadId;
    }

    /**
     * @return ChatPayload|null
     */
    public function payload(string $threadId, string $tenantId, string $userId): ?array
    {
        $user = $this->authenticatedUser();

        if (! $user instanceof Authenticatable || (string) $user->getAuthIdentifier() !== $userId) {
            return null;
        }

        $row = $this->findFor(
            threadId: $threadId,
            tenantId: $tenantId,
            userId: $userId,
            channel: $this->channelFor($user),
        );

        if (! $row instanceof ThreadModel) {
            return null;
        }

        $bot = $this->registrar->get($this->bot);
        $driver = $this->registrar->webConnection($bot->name(), $this->connection);
        $owner = $driver->owner($this->request, $user, $bot);

        if ($owner === null) {
            return null;
        }

        $thread = $driver->thread($owner, $threadId, $bot->name());

        return (new ChatProps($bot, $driver, $thread, $this->snapshots, $this->transcript))->toArray();
    }

    /**
     * @return ChatPayload
     */
    public function emptyPayload(): array
    {
        $bot = $this->registrar->get($this->bot);
        $driver = $this->registrar->webConnection($bot->name(), $this->connection);

        return [
            'threadId' => '',
            'offset' => 0,
            'endpoint' => $driver->url($bot),
            'streamEndpoint' => '',
            'messages' => [],
            'interrupts' => [],
            'transcriptPath' => null,
            'capabilities' => [
                'streaming' => true,
                'approvals' => true,
                'retry' => true,
            ],
            'attachments' => [
                'maxFiles' => (int) config('converse.attachments.max_files', 5),
                'maxBytes' => (int) config('converse.attachments.max_bytes', 10485760),
                'mimeTypes' => array_values((array) config('converse.attachments.mime_types', [])),
            ],
        ];
    }

    /**
     * @param  array<string, mixed>  $metadata
     */
    public function ensure(
        string $threadId,
        string $tenantId,
        string $userId,
        string $channel,
        array $metadata = [],
    ): ConverseThread {
        $thread = new Thread(
            connection: $this->connection,
            channel: $channel,
            id: $threadId,
            directMessage: true,
            bot: $this->bot,
        );

        $row = ConverseThread::query()->firstOrCreate(
            $this->attributes($thread),
            [
                'channel' => $channel,
                'type' => ThreadType::DirectMessage->value,
            ],
        );

        $currentTenant = $row->getAttribute('tenant_id');
        $currentUser = $row->getAttribute('user_id');

        if (
            ($currentTenant !== null && (string) $currentTenant !== $tenantId)
            || ($currentUser !== null && (string) $currentUser !== $userId)
        ) {
            throw new RuntimeException('Percakapan ini milik pengguna atau workspace lain.');
        }

        $existing = $row->getAttribute('context_metadata');
        $existing = is_array($existing) ? $existing : [];

        $row->forceFill([
            'tenant_id' => $tenantId,
            'user_id' => $userId,
            'context_metadata' => ThreadContext::merge($existing, $metadata),
        ])->save();

        return $row;
    }

    public function findFor(
        string $threadId,
        string $tenantId,
        string $userId,
        string $channel,
        ?string $page = null,
    ): ?ConverseThread {
        $thread = new Thread(
            connection: $this->connection,
            channel: $channel,
            id: $threadId,
            directMessage: true,
            bot: $this->bot,
        );

        $row = ConverseThread::query()
            ->where($this->attributes($thread))
            ->when($page !== null, fn ($query) => $query->where('context_metadata->page', $page))
            ->first();

        if (! $row instanceof ConverseThread) {
            return null;
        }

        return (string) $row->getAttribute('tenant_id') === $tenantId
            && (string) $row->getAttribute('user_id') === $userId
                ? $row
                : null;
    }

    public function findForInbox(
        string $conversationId,
        string $tenantId,
        string $userId,
    ): ?ConverseThread {
        $row = ConverseThread::query()
            ->where('bot', $this->bot)
            ->where('connection', $this->connection)
            ->where('tenant_id', $tenantId)
            ->where('user_id', $userId)
            ->where('context_metadata->page', 'inbox')
            ->where('context_metadata->conversation_id', $conversationId)
            ->orderByDesc('id')
            ->first();

        return $row instanceof ConverseThread ? $row : null;
    }

    public function findLatestGeneralForPage(
        string $tenantId,
        string $userId,
        string $page,
    ): ?ConverseThread {
        return ConverseThread::query()
            ->where('bot', $this->bot)
            ->where('connection', $this->connection)
            ->where('tenant_id', $tenantId)
            ->where('user_id', $userId)
            ->where('context_metadata->page', $page)
            ->whereNull('context_metadata->conversation_id')
            ->orderByDesc('updated_at')
            ->orderByDesc('id')
            ->first();
    }

    /**
     * @return list<ThreadSummary>
     */
    public function listFor(
        string $tenantId,
        string $userId,
        string $page,
        int $limit = 50,
    ): array {
        $summaries = ConverseThread::query()
            ->where('bot', $this->bot)
            ->where('connection', $this->connection)
            ->where('tenant_id', $tenantId)
            ->where('user_id', $userId)
            ->where('context_metadata->page', $page)
            ->orderByDesc('updated_at')
            ->orderByDesc('id')
            ->limit(max(1, min(200, $limit)))
            ->get()
            ->map($this->summary(...))
            ->all();

        return array_values($summaries);
    }

    /**
     * @param  array<string, mixed>  $metadata
     */
    public function mergeMetadata(ThreadModel $row, array $metadata): ThreadModel
    {
        $existing = $row->getAttribute('context_metadata');
        $existing = is_array($existing) ? $existing : [];

        $row->forceFill([
            'context_metadata' => ThreadContext::merge($existing, $metadata),
        ])->save();

        return $row;
    }

    public function delete(ThreadModel $row): void
    {
        $agentConversation = $row->getAttribute('agent_conversation_id');

        $row->delete();

        if (! is_string($agentConversation) || $agentConversation === '') {
            return;
        }

        try {
            Conversation::query()->whereKey($agentConversation)->delete();
        } catch (Throwable) {
            // The transcript row is gone; an orphaned AI conversation is inert.
        }
    }

    public function threadId(ThreadModel $row): string
    {
        return (string) $row->toThread()->id();
    }

    public function summary(ThreadModel $row): ThreadSummary
    {
        $metadata = $row->getAttribute('context_metadata');
        $metadata = is_array($metadata) ? $metadata : [];

        $title = $metadata[ThreadContext::TITLE] ?? null;
        $contextTitle = $metadata[ThreadContext::CONTEXT_TITLE] ?? null;

        return new ThreadSummary(
            id: $this->threadId($row),
            title: is_string($title) && trim($title) !== ''
                ? $title
                : 'Percakapan baru',
            contextLabel: is_string($contextTitle) && trim($contextTitle) !== ''
                ? $contextTitle
                : null,
            updatedAt: $row->getAttribute('updated_at'),
        );
    }

    private function authenticatedUser(): ?Authenticatable
    {
        $user = Filament::auth()->user() ?? $this->request->user();

        return $user instanceof Authenticatable ? $user : null;
    }

    /**
     * @return array{bot: string, connection: string, external_id: string}
     */
    private function attributes(Thread $thread): array
    {
        return [
            'bot' => $this->bot,
            'connection' => $this->connection,
            'external_id' => $thread->externalId(),
        ];
    }
}
