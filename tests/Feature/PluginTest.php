<?php

declare(strict_types=1);

use Filament\Facades\Filament;
use Siddiqar\FilamentConverse\FilamentConversePlugin;

it('registers the plugin on the tenant panel', function (): void {
    $plugin = Filament::getCurrentPanel()?->getPlugin(FilamentConversePlugin::ID);

    expect($plugin)
        ->toBeInstanceOf(FilamentConversePlugin::class)
        ->and($plugin?->assistantScope())->not->toBeNull()
        ->and($plugin?->inboxScope())->not->toBeNull();
});
