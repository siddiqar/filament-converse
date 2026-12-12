<?php

declare(strict_types=1);

namespace Siddiqar\FilamentConverse\Contracts;

/**
 * Supplies the read-only summary of the customer conversation an inbox
 * assistant thread is anchored to.
 *
 * Implementations must fail closed: a conversation that does not belong to the
 * given tenant returns null instead of another tenant's data.
 *
 * @phpstan-type ConversationContext array{title: string, summary: string}
 */
interface ConversationContextResolver
{
    /**
     * @return array{title: string, summary: string}|null
     */
    public function resolve(string $conversationId, string $tenantId, string $userId): ?array;
}
