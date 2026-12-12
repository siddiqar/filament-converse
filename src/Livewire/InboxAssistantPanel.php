<?php

declare(strict_types=1);

namespace Siddiqar\FilamentConverse\Livewire;

use Illuminate\Contracts\View\View;
use Livewire\Attributes\On;
use Livewire\Component;
use Siddiqar\FilamentConverse\Concerns\ResolvesConverseContext;
use Siddiqar\FilamentConverse\Support\ThreadContext;

/**
 * The compact assistant embedded in the Tenant inbox.
 *
 * The panel keeps one thread per customer conversation, user, and tenant. The
 * active conversation is resolved through the application's context resolver;
 * a conversation outside the active tenant yields no context at all.
 */
final class InboxAssistantPanel extends Component
{
    use ResolvesConverseContext;

    public ?string $conversationId = null;

    public bool $enabled = true;

    public bool $open = false;

    public ?string $activeThreadId = null;

    public ?string $contextLabel = null;

    public bool $contextAvailable = false;

    private ?string $memoizedPayloadThreadId = null;

    /** @var array<string, mixed>|null */
    private ?array $memoizedPayload = null;

    public function mount(?string $conversationId = null, bool $open = false): void
    {
        $this->conversationId = $this->normalizeConversationId($conversationId);
        $this->enabled = $this->panelAuthorized();

        if ($open && $this->enabled) {
            $this->openPanel();
        }
    }

    #[On('converse:conversation-selected')]
    public function handleConversationSelected(?string $conversationId = null): void
    {
        $this->conversationId = $this->normalizeConversationId($conversationId);
        $this->activeThreadId = null;
        $this->contextLabel = null;
        $this->contextAvailable = false;

        if ($this->open) {
            $this->openPanel();
        }
    }

    public function toggle(): void
    {
        if (! $this->panelAuthorized()) {
            return;
        }

        if ($this->open) {
            $this->open = false;

            return;
        }

        $this->openPanel();
    }

    public function close(): void
    {
        $this->open = false;

        $this->dispatch('converse:inbox-assistant-closed');
    }

    /**
     * @return array<string, mixed>|null
     */
    public function chatPayload(): ?array
    {
        if (! $this->panelAuthorized()) {
            return null;
        }

        $tenantId = $this->tenantId();
        $userId = $this->userId();

        if ($tenantId === null || $userId === null) {
            return null;
        }

        if ($this->activeThreadId === null) {
            return $this->threads()->emptyPayload();
        }

        if ($this->memoizedPayload !== null && $this->memoizedPayloadThreadId === $this->activeThreadId) {
            return $this->memoizedPayload;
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
        return $this->rootId('filament-converse-inbox');
    }

    public function title(): string
    {
        return (string) config('filament-converse.inbox.title', 'Asisten');
    }

    public function placeholder(): string
    {
        return (string) config('filament-converse.inbox.placeholder', 'Tanyakan tentang percakapan ini...');
    }

    private function openPanel(): void
    {
        $tenantId = $this->tenantId();
        $userId = $this->userId();

        if (! $this->panelAuthorized() || $tenantId === null || $userId === null) {
            return;
        }

        $context = $this->resolveContext($tenantId, $userId);
        $hasConversationContext = $this->conversationId !== null && $context !== null;

        if ($this->conversationId !== null) {
            $this->contextAvailable = $hasConversationContext;
        }

        $metadata = [
            ThreadContext::SURFACE => 'tenant_web',
            ThreadContext::PAGE => 'inbox',
            ThreadContext::ACTIVE_TENANT_ID => $tenantId,
            ThreadContext::CONVERSATION_ID => $hasConversationContext ? $this->conversationId : null,
            ThreadContext::CONTEXT_TITLE => $context['title'] ?? null,
            ThreadContext::CONTEXT_SUMMARY => $context['summary'] ?? null,
            ThreadContext::TITLE => $context === null
                ? 'Asisten kotak masuk'
                : 'Konteks: '.$context['title'],
        ];

        $row = $hasConversationContext
            ? $this->threads()->findForInbox((string) $this->conversationId, $tenantId, $userId)
            : $this->threads()->findLatestGeneralForPage($tenantId, $userId, 'inbox');

        if ($row === null) {
            $this->activeThreadId = $this->threads()->start(
                tenantId: $tenantId,
                userId: $userId,
                metadata: $metadata,
            );
        } else {
            $this->threads()->mergeMetadata($row, $metadata);
            $this->activeThreadId = $this->threads()->threadId($row);
        }

        $this->contextLabel = $context['title'] ?? null;
        $this->open = true;
        $this->memoizedPayloadThreadId = null;
        $this->memoizedPayload = null;

        $this->dispatchPayload(
            rootId: $this->chatRootId(),
            payload: $this->chatPayload(),
            contextLabel: $this->contextLabel,
        );
    }

    /**
     * @return array{title: string, summary: string}|null
     */
    private function resolveContext(string $tenantId, string $userId): ?array
    {
        if ($this->conversationId === null) {
            return null;
        }

        $resolver = $this->contextResolver();

        if ($resolver === null) {
            return null;
        }

        return $resolver->resolve($this->conversationId, $tenantId, $userId);
    }

    private function normalizeConversationId(?string $conversationId): ?string
    {
        $conversationId = is_string($conversationId) ? trim($conversationId) : null;

        return $conversationId === null || $conversationId === '' ? null : $conversationId;
    }

    private function panelAuthorized(): bool
    {
        return $this->inboxScope()?->canAccess() ?? false;
    }

    public function render(): View
    {
        /** @var view-string $view */
        $view = 'filament-converse::inbox-assistant-panel-livewire';

        return view($view);
    }
}
