<?php

declare(strict_types=1);

namespace Siddiqar\FilamentConverse\Tests;

use BladeUI\Heroicons\BladeHeroiconsServiceProvider;
use BladeUI\Icons\BladeIconsServiceProvider;
use Filament\Actions\ActionsServiceProvider;
use Filament\Facades\Filament;
use Filament\FilamentServiceProvider;
use Filament\Forms\FormsServiceProvider;
use Filament\Infolists\InfolistsServiceProvider;
use Filament\Notifications\NotificationsServiceProvider;
use Filament\Schemas\SchemasServiceProvider;
use Filament\Support\SupportServiceProvider;
use Filament\Tables\TablesServiceProvider;
use Filament\Widgets\WidgetsServiceProvider;
use Illuminate\Contracts\Auth\Authenticatable;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Gate;
use Laravel\Ai\AiServiceProvider;
use Laravel\Converse\ConverseServiceProvider;
use Laravel\Converse\Facades\Converse;
use Livewire\LivewireServiceProvider;
use Orchestra\Testbench\TestCase as Orchestra;
use Siddiqar\FilamentConverse\FilamentConverseServiceProvider;
use Siddiqar\FilamentConverse\Tests\Fixtures\AppPanelProvider;
use Siddiqar\FilamentConverse\Tests\Fixtures\RecordingConversationContextResolver;
use Siddiqar\FilamentConverse\Tests\Fixtures\TestAgent;
use Siddiqar\FilamentConverse\Tests\Fixtures\TestTenant;
use Siddiqar\FilamentConverse\Tests\Fixtures\TestUser;

abstract class TestCase extends Orchestra
{
    protected TestUser $user;

    protected TestTenant $tenant;

    protected RecordingConversationContextResolver $resolver;

    protected function setUp(): void
    {
        parent::setUp();

        Gate::define('test.converse.use', static fn (?Authenticatable $user): bool => $user !== null);

        Converse::agent('reken', TestAgent::class)->connections(['web']);

        $this->user = TestUser::query()->create([
            'name' => 'Converse Tester',
            'email' => 'converse@example.test',
        ]);

        $this->tenant = TestTenant::query()->create([
            'name' => 'Rental Converse',
        ]);

        $this->actingAs($this->user);

        Filament::setCurrentPanel('app');
        Filament::setTenant($this->tenant);
        Filament::bootCurrentPanel();

        $this->resolver = new RecordingConversationContextResolver;
        $this->app->instance(RecordingConversationContextResolver::class, $this->resolver);
    }

    /**
     * @return array<int, class-string>
     */
    protected function getPackageProviders($app): array
    {
        return [
            ActionsServiceProvider::class,
            BladeHeroiconsServiceProvider::class,
            BladeIconsServiceProvider::class,
            FilamentServiceProvider::class,
            FormsServiceProvider::class,
            InfolistsServiceProvider::class,
            LivewireServiceProvider::class,
            NotificationsServiceProvider::class,
            SchemasServiceProvider::class,
            SupportServiceProvider::class,
            TablesServiceProvider::class,
            WidgetsServiceProvider::class,
            AiServiceProvider::class,
            ConverseServiceProvider::class,
            FilamentConverseServiceProvider::class,
            AppPanelProvider::class,
        ];
    }

    /**
     * @param  Application  $app
     */
    protected function defineEnvironment($app): void
    {
        $app['config']->set('app.key', 'base64:Ft9UkK5wkCnUKZFKSE7iZFMDUHUPd4w0FM31yzEjyqw=');
        $app['config']->set('auth.providers.users.model', TestUser::class);
        $app['config']->set('cache.default', 'array');
        $app['config']->set('queue.default', 'sync');
        $app['config']->set('session.driver', 'array');
        $app['config']->set('filesystems.default', 'local');

        $app['config']->set('converse.connections.web', [
            'driver' => 'web',
            'middleware' => ['web'],
            'guard' => 'web',
            'guests' => false,
            'transport' => 'stream',
        ]);

        $app['config']->set('converse.attachments.max_files', 5);
        $app['config']->set('converse.attachments.max_bytes', 10485760);
        $app['config']->set('converse.attachments.mime_types', [
            'image/jpeg',
            'image/png',
            'application/pdf',
            'text/plain',
        ]);

        $app['config']->set('filament-converse.bot', 'reken');
        $app['config']->set('filament-converse.connection', 'web');
    }

    protected function defineDatabaseMigrations(): void
    {
        $this->loadMigrationsFrom([
            __DIR__.'/../vendor/laravel/converse/database/migrations',
            __DIR__.'/../vendor/laravel/ai/database/migrations',
            __DIR__.'/Fixtures/migrations',
        ]);
    }
}
