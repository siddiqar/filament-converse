<?php

declare(strict_types=1);

namespace Siddiqar\FilamentConverse;

use Closure;
use Filament\Contracts\Plugin;
use Filament\Panel;
use Filament\Support\Facades\FilamentView;
use Livewire\Livewire;
use Siddiqar\FilamentConverse\Dto\ConverseScope;
use Siddiqar\FilamentConverse\Livewire\InboxAssistantPanel;
use Siddiqar\FilamentConverse\Pages\AssistantPage;

/**
 * Installs the Converse web assistant on a Filament panel.
 *
 * The same plugin drives the standalone assistant page and the embedded inbox
 * panel. `siddiqar/filament-gowa` owns the inbox layout; this package only
 * contributes the render hook, so neither package depends on the other.
 */
final class FilamentConversePlugin implements Plugin
{
    public const string ID = 'filament-converse';

    private ?ConverseScope $assistant = null;

    private ?ConverseScope $inbox = null;

    public static function make(): static
    {
        return app(self::class);
    }

    public function getId(): string
    {
        return self::ID;
    }

    /**
     * @param  class-string  $page
     * @param  Closure(): bool|null  $feature
     */
    public function assistant(
        string $page = AssistantPage::class,
        string $permission = '',
        ?Closure $feature = null,
        bool $requiresTenant = true,
    ): static {
        $this->assistant = new ConverseScope(
            target: $page,
            permission: $permission,
            feature: $feature,
            requiresTenant: $requiresTenant,
        );

        return $this;
    }

    /**
     * @param  class-string  $component
     * @param  class-string|null  $contextResolver
     * @param  Closure(): bool|null  $feature
     */
    public function inbox(
        ?string $hook = null,
        string $component = InboxAssistantPanel::class,
        string $permission = '',
        ?Closure $feature = null,
        ?string $contextResolver = null,
    ): static {
        $this->inbox = new ConverseScope(
            target: $component,
            permission: $permission,
            feature: $feature,
            hook: $hook ?? (string) config('filament-converse.inbox.hook', 'filament-gowa::inbox.assistant-panel'),
            contextResolver: $contextResolver,
        );

        return $this;
    }

    public function register(Panel $panel): void
    {
        if ($this->assistant instanceof ConverseScope) {
            $panel->pages([$this->assistant->target]);
        }
    }

    public function boot(Panel $panel): void
    {
        if (! $this->inbox instanceof ConverseScope || $this->inbox->hook === null) {
            return;
        }

        $component = $this->inbox->target;

        FilamentView::registerRenderHook(
            $this->inbox->hook,
            static function (array $data) use ($component): string {
                $parameters = [
                    'conversationId' => $data['conversationId'] ?? $data['activeConversationId'] ?? null,
                ];

                if ((bool) ($data['assistantOpen'] ?? false)) {
                    $parameters['open'] = true;
                }

                return Livewire::mount(
                    $component,
                    $parameters,
                    'filament-converse-inbox-assistant',
                );
            },
        );
    }

    public function assistantScope(): ?ConverseScope
    {
        return $this->assistant;
    }

    public function inboxScope(): ?ConverseScope
    {
        return $this->inbox;
    }
}
