<?php

declare(strict_types=1);

use Livewire\Livewire;
use Siddiqar\FilamentConverse\Models\ConverseThread;
use Siddiqar\FilamentConverse\Pages\AssistantPage;
use Siddiqar\FilamentConverse\Support\ThreadRepository;
use Siddiqar\FilamentConverse\Tests\Fixtures\TestTenant;

it('renders a thread sidebar and a stream-capable converse payload', function (): void {
    $component = Livewire::test(AssistantPage::class)
        ->assertOk()
        ->assertSee('Percakapan')
        ->assertSee('data-filament-converse', false)
        ->assertSee('wire:ignore', false);

    expect($component->instance()->getTitle())->toBe('Asisten')
        ->and(AssistantPage::getNavigationLabel())->toBe('Asisten');

    $payload = $component->instance()->chatPayload();

    expect($payload)
        ->toBeArray()
        ->toHaveKeys([
            'threadId',
            'offset',
            'endpoint',
            'streamEndpoint',
            'messages',
            'interrupts',
            'capabilities',
            'attachments',
        ])
        ->and($payload['endpoint'])->toContain('/converse/reken/web')
        ->and($payload['streamEndpoint'])->toContain('/stream')
        ->and($payload['capabilities']['streaming'])->toBeTrue()
        ->and($payload['capabilities']['approvals'])->toBeTrue()
        ->and($payload['attachments']['maxFiles'])->toBe(5);

    $row = ConverseThread::query()->firstOrFail();

    expect($row->getAttribute('tenant_id'))->toBe((string) $this->tenant->getKey())
        ->and($row->getAttribute('user_id'))->toBe((string) $this->user->getAuthIdentifier())
        ->and($row->getAttribute('context_metadata')['page'] ?? null)->toBe('assistant');
});

it('creates a new scoped thread and lists it first', function (): void {
    Livewire::test(AssistantPage::class);

    $other = TestTenant::query()->create(['name' => 'Rental Kedua']);
    $repository = app(ThreadRepository::class);
    $channel = $repository->channelFor($this->user);

    $foreign = $repository->ensure(
        threadId: 'foreign-thread',
        tenantId: (string) $other->getKey(),
        userId: (string) $this->user->getAuthIdentifier(),
        channel: $channel,
        metadata: ['page' => 'assistant'],
    );

    expect($foreign->getAttribute('tenant_id'))->not->toBe((string) $this->tenant->getKey());

    $component = Livewire::test(AssistantPage::class);

    $initial = $component->instance()->activeThreadId;

    $component->call('selectThread', 'foreign-thread')
        ->assertSet('activeThreadId', $initial);

    expect($component->instance()->chatPayload()['threadId'] ?? null)->not->toBe('foreign-thread');
});

it('deletes only a thread owned by the active user and tenant', function (): void {
    $component = Livewire::test(AssistantPage::class);

    $threadId = $component->instance()->activeThreadId;

    expect($threadId)->toBeString();

    $component->call('deleteThread', (string) $threadId);

    expect(ConverseThread::query()->count())->toBe(1)
        ->and(ConverseThread::query()->first()?->getAttribute('context_metadata')['page'] ?? null)->toBe('assistant');
});

it('uses the configured assistant copy and chat prompts', function (): void {
    config()->set('filament-converse.assistant.title', 'Asisten Reken');
    config()->set('filament-converse.assistant.navigation_label', 'Asisten Reken');
    config()->set('filament-converse.assistant.placeholder', 'Tanyakan apa saja tentang workspace ini...');
    config()->set('filament-converse.chat.title', 'Asisten Reken');
    config()->set('filament-converse.chat.empty_copy', 'Mulai dari ringkasan hari ini.');
    config()->set('filament-converse.chat.suggestions', ['Ringkas operasional hari ini.']);
    config()->set('filament-converse.chat.quick_commands', [
        ['command' => '/hariini', 'label' => '/hariini - ringkasan'],
    ]);
    config()->set('filament-converse.chat.commands', [
        ['name' => 'hariini', 'args' => '', 'description' => 'Ringkasan operasional hari ini.'],
    ]);

    $component = Livewire::test(AssistantPage::class)
        ->assertSee('Asisten Reken')
        ->assertSee('Mulai dari ringkasan hari ini.')
        ->assertSee('Ringkas operasional hari ini.')
        ->assertSee('/hariini - ringkasan');

    expect($component->instance()->getTitle())->toBe('Asisten Reken')
        ->and(AssistantPage::getNavigationLabel())->toBe('Asisten Reken')
        ->and($component->instance()->placeholder())->toBe('Tanyakan apa saja tentang workspace ini...');
});

it('uses the configured telegram link label and hides it when disabled', function (): void {
    config()->set('converse.connections.telegram', ['driver' => 'telegram']);
    config()->set('filament-converse.telegram.label', 'Tautkan Telegram');

    Livewire::test(AssistantPage::class)
        ->assertSee('Tautkan Telegram');

    config()->set('filament-converse.telegram.enabled', false);

    Livewire::test(AssistantPage::class)
        ->assertDontSee('Tautkan Telegram');
});

it('never selects or deletes an inbox thread from the standalone page', function (): void {
    $repository = app(ThreadRepository::class);
    $channel = $repository->channelFor($this->user);

    $inboxRow = $repository->ensure(
        threadId: 'inbox-thread',
        tenantId: (string) $this->tenant->getKey(),
        userId: (string) $this->user->getAuthIdentifier(),
        channel: $channel,
        metadata: ['page' => 'inbox', 'conversation_id' => 'conversation-1'],
    );

    $component = Livewire::test(AssistantPage::class);
    $initial = $component->instance()->activeThreadId;

    $component->call('selectThread', 'inbox-thread')
        ->assertSet('activeThreadId', $initial)
        ->call('deleteThread', 'inbox-thread');

    expect(ConverseThread::query()->whereKey($inboxRow->getKey())->exists())->toBeTrue();
});
