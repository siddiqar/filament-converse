<?php

declare(strict_types=1);

namespace Siddiqar\FilamentConverse\Assets;

use Filament\Support\Assets\Css;

final class VersionedCss extends Css
{
    use HasContentVersion;
}
