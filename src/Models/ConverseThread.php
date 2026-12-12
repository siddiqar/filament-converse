<?php

declare(strict_types=1);

namespace Siddiqar\FilamentConverse\Models;

use Laravel\Converse\Models\Thread as ConverseThreadModel;
use Laravel\Converse\Thread;

/**
 * The Converse thread row with the Tenant columns cast for the package.
 *
 * The application migration adds `tenant_id`, `user_id`, and `context_metadata`
 * to Converse's table, but Converse's own model does not know them. Replacing
 * the model through `ConverseManager::useThreadModel()` keeps every store and
 * this package reading and writing the same array metadata.
 */
final class ConverseThread extends ConverseThreadModel
{
    public static function forThread(Thread $thread): ?self
    {
        return self::query()
            ->where('bot', $thread->bot() ?? '')
            ->where('connection', $thread->connection())
            ->where('external_id', $thread->externalId())
            ->first();
    }

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            ...parent::casts(),
            'tenant_id' => 'string',
            'user_id' => 'string',
            'context_metadata' => 'array',
        ];
    }
}
