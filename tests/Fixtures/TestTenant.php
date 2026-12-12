<?php

declare(strict_types=1);

namespace Siddiqar\FilamentConverse\Tests\Fixtures;

use Illuminate\Database\Eloquent\Model;

/**
 * @property int $id
 * @property string $name
 */
final class TestTenant extends Model
{
    protected $table = 'test_tenants';

    protected $guarded = [];
}
