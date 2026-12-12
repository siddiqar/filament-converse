<?php

declare(strict_types=1);

namespace Siddiqar\FilamentConverse\Dto;

use Closure;
use Filament\Facades\Filament;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Gate;

final readonly class ConverseScope
{
    /**
     * @param  class-string  $target
     * @param  Closure(): bool|null  $feature
     * @param  class-string|null  $contextResolver
     */
    public function __construct(
        public string $target,
        public string $permission = '',
        public ?Closure $feature = null,
        public ?string $hook = null,
        public ?string $contextResolver = null,
        public bool $requiresTenant = true,
    ) {}

    public function canAccess(): bool
    {
        if (($this->requiresTenant && ! Filament::getTenant() instanceof Model) || Filament::auth()->user() === null) {
            return false;
        }

        if ($this->permission === '' || ! Gate::allows($this->permission)) {
            return false;
        }

        return ! ($this->feature instanceof Closure) || (bool) ($this->feature)();
    }
}
