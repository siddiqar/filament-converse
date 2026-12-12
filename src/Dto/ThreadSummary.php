<?php

declare(strict_types=1);

namespace Siddiqar\FilamentConverse\Dto;

use Carbon\CarbonInterface;

/**
 * One row in the standalone assistant's thread sidebar.
 */
final readonly class ThreadSummary
{
    public function __construct(
        public string $id,
        public string $title,
        public ?string $contextLabel,
        public ?CarbonInterface $updatedAt,
    ) {}
}
