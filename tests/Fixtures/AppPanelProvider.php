<?php

declare(strict_types=1);

namespace Siddiqar\FilamentConverse\Tests\Fixtures;

use Filament\Panel;
use Filament\PanelProvider;
use Siddiqar\FilamentConverse\FilamentConversePlugin;

final class AppPanelProvider extends PanelProvider
{
    public function panel(Panel $panel): Panel
    {
        return $panel
            ->id('app')
            ->path('app')
            ->plugins([
                FilamentConversePlugin::make()
                    ->assistant(
                        permission: 'test.converse.use',
                        feature: static fn (): bool => true,
                    )
                    ->inbox(
                        permission: 'test.converse.use',
                        feature: static fn (): bool => true,
                        contextResolver: RecordingConversationContextResolver::class,
                    ),
            ]);
    }
}
