<?php

declare(strict_types=1);

namespace Siddiqar\FilamentConverse\Assets;

/**
 * Cache-busts a Filament asset with the content hash of its source file, so
 * rebuilding the package never leaves browsers on a stale bundle that shares
 * the same installed package version.
 */
trait HasContentVersion
{
    public function getVersion(): string
    {
        $path = $this->getPath();

        if (is_string($path) && $path !== '' && is_file($path)) {
            $hash = hash_file('sha1', $path);

            if (is_string($hash)) {
                return substr($hash, 0, 12);
            }
        }

        return parent::getVersion();
    }
}
