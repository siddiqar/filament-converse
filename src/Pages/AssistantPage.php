<?php

declare(strict_types=1);

namespace Siddiqar\FilamentConverse\Pages;

use BackedEnum;
use Filament\Actions\Action;
use Filament\Pages\Page;
use Filament\Support\Icons\Heroicon;
use Illuminate\Contracts\View\View;
use Illuminate\Database\Eloquent\Model;
use Laravel\Converse\Facades\Converse;
use Laravel\Converse\Models\LinkedAccount;
use Siddiqar\FilamentConverse\Concerns\ResolvesConverseContext;
use Siddiqar\FilamentConverse\Dto\ThreadSummary;
use Siddiqar\FilamentConverse\Support\ThreadContext;
use UnitEnum;

/**
 * The standalone Converse web assistant for a Tenant member.
 *
 * The page lists only threads whose `context_metadata.page` is `assistant` and
 * whose row carries the active Tenant and User. The chat itself is the
 * `@laravel/converse-vue` island, mounted in a `wire:ignore` root so Livewire
 * polling and DOM morphing cannot interrupt an open stream.
 */
class AssistantPage extends Page
{
    use ResolvesConverseContext;

    protected static ?string $slug = 'assistant';

    protected static ?string $title = null;

    protected static ?string $navigationLabel = null;

    protected static string|UnitEnum|null $navigationGroup = 'Asisten AI';

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedChatBubbleLeftRight;

    protected static ?int $navigationSort = 10;

    protected string $view = 'filament-converse::assistant-page';

    public bool $enabled = true;

    public ?string $activeThreadId = null;

    public ?string $contextLabel = null;

    private ?string $memoizedPayloadThreadId = null;

    /** @var array<string, mixed>|null */
    private ?array $memoizedPayload = null;

    public static function canAccess(): bool
    {
        return static::pluginInstance()?->assistantScope()?->canAccess() ?? false;
    }

    public function getTitle(): string
    {
        return static::$title ?? (string) config('filament-converse.assistant.title', 'Asisten');
    }

    public static function getNavigationLabel(): string
    {
        return static::$navigationLabel
            ?? (string) config('filament-converse.assistant.navigation_label', 'Asisten');
    }

    /**
     * @return list<Action>
     */
    protected function getHeaderActions(): array
    {
        $connection = config('filament-converse.telegram.connection');
        $connection = is_string($connection) && trim($connection) !== '' ? $connection : 'telegram';
        $enabled = (bool) config('filament-converse.telegram.enabled', true);
        $label = config('filament-converse.telegram.label');
        $label = is_string($label) && trim($label) !== '' ? $label : 'Hubungkan Telegram';

        return [
            Action::make('linkTelegram')
                ->label($label)
                ->icon(Heroicon::OutlinedLink)
                ->visible(fn (): bool => $enabled
                    && static::canAccess()
                    && $this->telegramConfigured($connection)
                    && ! $this->telegramLinked($connection))
                ->modalHeading($label)
                ->modalSubmitAction(false)
                ->modalCancelActionLabel('Tutup')
                ->modalContent(function () use ($connection): View {
                    $user = $this->user();
                    $link = $user instanceof Model && $this->telegramConfigured($connection)
                        ? Converse::linkCode($user, $connection)
                        : null;

                    /** @var view-string $view */
                    $view = 'filament-converse::telegram-link';

                    return view($view, ['link' => $link]);
                }),
        ];
    }

    private function telegramConfigured(string $connection): bool
    {
        return is_array(config('converse.connections.'.$connection));
    }

    private function telegramLinked(string $connection): bool
    {
        $user = $this->user();

        if (! $user instanceof Model) {
            return false;
        }

        return LinkedAccount::query()
            ->where('connection', $connection)
            ->where('account_type', $user->getMorphClass())
            ->where('account_id', $user->getKey())
            ->exists();
    }

    public function mount(): void
    {
        $this->enabled = static::canAccess();

        if (! $this->enabled) {
            return;
        }

        $threads = $this->threadSummaries();

        $this->activeThreadId = $threads === []
            ? $this->startThread()
            : $threads[0]->id;
    }

    /**
     * @return list<ThreadSummary>
     */
    public function threadSummaries(): array
    {
        $tenantId = $this->tenantId();
        $userId = $this->userId();

        if ($tenantId === null || $userId === null) {
            return [];
        }

        return $this->threads()->listFor(
            tenantId: $tenantId,
            userId: $userId,
            page: 'assistant',
            limit: max(1, (int) config('filament-converse.assistant.thread_limit', 50)),
        );
    }

    /**
     * @return array<string, mixed>|null
     */
    public function chatPayload(): ?array
    {
        if (! static::canAccess() || $this->activeThreadId === null) {
            return null;
        }

        if ($this->memoizedPayload !== null && $this->memoizedPayloadThreadId === $this->activeThreadId) {
            return $this->memoizedPayload;
        }

        $tenantId = $this->tenantId();
        $userId = $this->userId();

        if ($tenantId === null || $userId === null) {
            return null;
        }

        $this->memoizedPayloadThreadId = $this->activeThreadId;
        $this->memoizedPayload = $this->threads()->payload(
            threadId: $this->activeThreadId,
            tenantId: $tenantId,
            userId: $userId,
        );

        return $this->memoizedPayload;
    }

    public function chatRootId(): string
    {
        return $this->rootId('filament-converse-assistant');
    }

    /**
     * Overrides for the chat-root partial (emptyCopy, suggestions, quickCommands, ...).
     *
     * @return array<string, mixed>
     */
    public function chatCopy(): array
    {
        return [];
    }

    public function placeholder(): string
    {
        return (string) config('filament-converse.assistant.placeholder', 'Tulis pertanyaan Anda...');
    }

    public function newThread(): void
    {
        if (! static::canAccess()) {
            return;
        }

        $threadId = $this->startThread();

        if ($threadId === null) {
            return;
        }

        $this->activeThreadId = $threadId;
        $this->contextLabel = null;

        $this->pushPayload();
    }

    public function selectThread(string $threadId): void
    {
        if (! static::canAccess()) {
            return;
        }

        $tenantId = $this->tenantId();
        $userId = $this->userId();
        $user = $this->user();

        if ($tenantId === null || $userId === null || $user === null) {
            return;
        }

        $row = $this->threads()->findFor(
            threadId: $threadId,
            tenantId: $tenantId,
            userId: $userId,
            channel: $this->threads()->channelFor($user),
            page: 'assistant',
        );

        if ($row === null) {
            return;
        }

        $summary = $this->threads()->summary($row);

        $this->activeThreadId = $summary->id;
        $this->contextLabel = $summary->contextLabel;

        $this->pushPayload();
    }

    public function deleteThread(string $threadId): void
    {
        if (! static::canAccess()) {
            return;
        }

        $tenantId = $this->tenantId();
        $userId = $this->userId();
        $user = $this->user();

        if ($tenantId === null || $userId === null || $user === null) {
            return;
        }

        $row = $this->threads()->findFor(
            threadId: $threadId,
            tenantId: $tenantId,
            userId: $userId,
            channel: $this->threads()->channelFor($user),
            page: 'assistant',
        );

        if ($row === null) {
            return;
        }

        $this->threads()->delete($row);

        if ($this->activeThreadId !== $threadId) {
            return;
        }

        $threads = $this->threadSummaries();

        $this->activeThreadId = $threads === [] ? $this->startThread() : $threads[0]->id;
        $this->contextLabel = null;

        $this->pushPayload();
    }

    protected function startThread(): ?string
    {
        $tenantId = $this->tenantId();
        $userId = $this->userId();

        if ($tenantId === null || $userId === null) {
            return null;
        }

        return $this->threads()->start(
            tenantId: $tenantId,
            userId: $userId,
            metadata: $this->threadMetadata($tenantId),
        );
    }

    /**
     * @return array<string, mixed>
     */
    protected function threadMetadata(string $tenantId): array
    {
        return [
            ThreadContext::SURFACE => 'tenant_web',
            ThreadContext::PAGE => 'assistant',
            ThreadContext::ACTIVE_TENANT_ID => $tenantId,
        ];
    }

    private function pushPayload(): void
    {
        $this->memoizedPayloadThreadId = null;
        $this->memoizedPayload = null;

        $this->dispatchPayload(
            rootId: $this->chatRootId(),
            payload: $this->chatPayload(),
            contextLabel: $this->contextLabel,
        );
    }
}
