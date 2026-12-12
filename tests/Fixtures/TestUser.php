<?php

declare(strict_types=1);

namespace Siddiqar\FilamentConverse\Tests\Fixtures;

use Filament\Models\Contracts\FilamentUser;
use Filament\Panel;
use Illuminate\Foundation\Auth\User as Authenticatable;

/**
 * @property int $id
 * @property string $name
 * @property string $email
 */
final class TestUser extends Authenticatable implements FilamentUser
{
    protected $table = 'test_users';

    protected $guarded = [];

    public function canAccessPanel(Panel $panel): bool
    {
        return true;
    }
}
