<?php

declare(strict_types=1);

use Siddiqar\FilamentConverse\FilamentConverseServiceProvider;

it('boots the package service provider', function (): void {
    expect(app()->getProvider(FilamentConverseServiceProvider::class))->not->toBeNull();
});
