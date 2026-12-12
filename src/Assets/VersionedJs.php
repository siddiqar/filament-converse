<?php

declare(strict_types=1);

namespace Siddiqar\FilamentConverse\Assets;

use Filament\Support\Assets\Js;

final class VersionedJs extends Js
{
    use HasContentVersion;
}
