<?php

declare(strict_types=1);

namespace Siddiqar\FilamentConverse\Support;

/**
 * The names and merge rules of the package's `context_metadata` bag.
 *
 * A null change removes the key instead of being filtered out silently. That
 * matters when a conversation selection no longer resolves: the previous
 * customer's summary must disappear instead of surviving the merge.
 */
final class ThreadContext
{
    public const string SURFACE = 'surface';

    public const string PAGE = 'page';

    public const string ACTIVE_TENANT_ID = 'active_tenant_id';

    public const string CONVERSATION_ID = 'conversation_id';

    public const string CONTEXT_TITLE = 'context_title';

    public const string CONTEXT_SUMMARY = 'context_summary';

    public const string TITLE = 'title';

    /**
     * @param  array<string, mixed>  $existing
     * @param  array<string, mixed>  $changes
     * @return array<string, mixed>
     */
    public static function merge(array $existing, array $changes): array
    {
        foreach ($changes as $key => $value) {
            if ($value === null) {
                unset($existing[$key]);

                continue;
            }

            $existing[$key] = $value;
        }

        return $existing;
    }
}
