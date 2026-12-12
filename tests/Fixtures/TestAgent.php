<?php

declare(strict_types=1);

namespace Siddiqar\FilamentConverse\Tests\Fixtures;

use Laravel\Ai\Contracts\Agent;
use Laravel\Ai\Promptable;

final class TestAgent implements Agent
{
    use Promptable;

    public function instructions(): string
    {
        return 'You are a test agent.';
    }
}
