<?php

declare(strict_types=1);

namespace Siddiqar\FilamentConverse;

use Filament\Support\Facades\FilamentAsset;
use Laravel\Converse\ConverseManager;
use Siddiqar\FilamentConverse\Assets\VersionedCss;
use Siddiqar\FilamentConverse\Assets\VersionedJs;
use Siddiqar\FilamentConverse\Models\ConverseThread;
use Spatie\LaravelPackageTools\Package;
use Spatie\LaravelPackageTools\PackageServiceProvider;

final class FilamentConverseServiceProvider extends PackageServiceProvider
{
    public static string $name = 'filament-converse';

    public function configurePackage(Package $package): void
    {
        $package
            ->name(self::$name)
            ->hasConfigFile()
            ->hasViews();
    }

    public function packageRegistered(): void
    {
        ConverseManager::useThreadModel(ConverseThread::class);
    }

    public function packageBooted(): void
    {
        FilamentAsset::register(
            [
                VersionedJs::make('filament-converse', __DIR__.'/../resources/dist/filament-converse.js')->module(),
                VersionedCss::make('filament-converse', __DIR__.'/../resources/css/filament-converse.css'),
            ],
            'siddiqar/filament-converse',
        );
    }
}
