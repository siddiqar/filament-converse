<?php

declare(strict_types=1);

namespace Siddiqar\FilamentConverse\Concerns;

use Filament\Facades\Filament;
use Illuminate\Database\Eloquent\Model;
use Siddiqar\FilamentConverse\Contracts\ConversationContextResolver;
use Siddiqar\FilamentConverse\Dto\ConverseScope;
use Siddiqar\FilamentConverse\FilamentConversePlugin;
use Siddiqar\FilamentConverse\Support\ThreadRepository;

/**
 * Reads the plugin scope, the Filament tenant, and the authenticated user for a
 * package Livewire component. Every query and payload is scoped through these
 * values, never through a client-supplied tenant.
 */
trait ResolvesConverseContext
{
    protected static function pluginInstance(): ?FilamentConversePlugin
    {
        $plugin = Filament::getCurrentPanel()?->getPlugin(FilamentConversePlugin::ID);

        return $plugin instanceof FilamentConversePlugin ? $plugin : null;
    }

    protected function assistantScope(): ?ConverseScope
    {
        return static::pluginInstance()?->assistantScope();
    }

    protected function inboxScope(): ?ConverseScope
    {
        return static::pluginInstance()?->inboxScope();
    }

    protected function tenant(): ?Model
    {
        $tenant = Filament::getTenant();

        return $tenant instanceof Model ? $tenant : null;
    }

    protected function user(): ?object
    {
        $user = Filament::auth()->user();

        return is_object($user) ? $user : null;
    }

    protected function tenantId(): ?string
    {
        $tenant = $this->tenant();

        return $tenant instanceof Model ? (string) $tenant->getKey() : null;
    }

    protected function userId(): ?string
    {
        $user = $this->user();

        return $user === null || ! method_exists($user, 'getAuthIdentifier')
            ? null
            : (string) $user->getAuthIdentifier();
    }

    protected function threads(): ThreadRepository
    {
        return app(ThreadRepository::class);
    }

    protected function contextResolver(): ?ConversationContextResolver
    {
        $resolver = $this->inboxScope()?->contextResolver;

        if (! is_string($resolver)) {
            return null;
        }

        $instance = app($resolver);

        return $instance instanceof ConversationContextResolver ? $instance : null;
    }

    protected function rootId(string $prefix): string
    {
        return $prefix.'-'.$this->getId();
    }

    /**
     * @param  array<string, mixed>|null  $payload
     */
    protected function dispatchPayload(string $rootId, ?array $payload, ?string $contextLabel = null): void
    {
        $this->dispatch(
            'filament-converse:payload',
            id: $rootId,
            payload: $payload,
            contextLabel: $contextLabel,
        );
    }
}
