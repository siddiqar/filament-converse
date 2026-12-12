<?php

declare(strict_types=1);

namespace Siddiqar\FilamentConverse\Tests\Fixtures;

use Siddiqar\FilamentConverse\Contracts\ConversationContextResolver;

final class RecordingConversationContextResolver implements ConversationContextResolver
{
    /**
     * @var list<array{conversation_id: string, tenant_id: string, user_id: string}>
     */
    public array $calls = [];

    /**
     * @var array<string, array{title: string, summary: string}>
     */
    public array $contexts = [];

    /**
     * @return array{title: string, summary: string}|null
     */
    public function resolve(string $conversationId, string $tenantId, string $userId): ?array
    {
        $this->calls[] = [
            'conversation_id' => $conversationId,
            'tenant_id' => $tenantId,
            'user_id' => $userId,
        ];

        return $this->contexts[$conversationId] ?? null;
    }
}
