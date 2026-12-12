<?php

declare(strict_types=1);

use Livewire\Livewire;
use Siddiqar\FilamentConverse\Livewire\InboxAssistantPanel;
use Siddiqar\FilamentConverse\Models\ConverseThread;

it('opens the inbox assistant with the conversation context injected into the thread', function (): void {
    $this->resolver->contexts['conversation-1'] = [
        'title' => 'Sari Pelanggan',
        'summary' => 'Konteks percakapan pelanggan aktif: Sari.',
    ];

    $component = Livewire::test(InboxAssistantPanel::class, [
        'conversationId' => 'conversation-1',
    ])
        ->assertSee('Asisten')
        ->assertSee('data-filament-converse', false)
        ->call('toggle')
        ->assertSet('open', true)
        ->assertSet('contextLabel', 'Sari Pelanggan')
        ->assertSet('contextAvailable', true)
        ->assertSee('data-show-header="0"', false);

    expect($this->resolver->calls)->toHaveCount(1)
        ->and($this->resolver->calls[0]['conversation_id'])->toBe('conversation-1')
        ->and($this->resolver->calls[0]['tenant_id'])->toBe((string) $this->tenant->getKey())
        ->and($this->resolver->calls[0]['user_id'])->toBe((string) $this->user->getAuthIdentifier());

    $row = ConverseThread::query()->firstOrFail();
    $metadata = $row->getAttribute('context_metadata');

    expect($metadata['page'] ?? null)->toBe('inbox')
        ->and($metadata['conversation_id'] ?? null)->toBe('conversation-1')
        ->and($metadata['context_summary'] ?? null)->toBe('Konteks percakapan pelanggan aktif: Sari.');

    $payload = $component->instance()->chatPayload();

    expect($payload['threadId'])->toBe((string) $row->toThread()->id())
        ->and($payload['capabilities']['approvals'])->toBeTrue();
});

it('fails closed when the conversation is outside the active tenant', function (): void {
    $component = Livewire::test(InboxAssistantPanel::class, [
        'conversationId' => 'conversation-from-other-tenant',
    ])
        ->call('toggle')
        ->assertSet('open', true)
        ->assertSet('contextAvailable', false)
        ->assertSet('contextLabel', null)
        ->assertSee('Konteks percakapan ini tidak tersedia');

    $metadata = ConverseThread::query()->firstOrFail()->getAttribute('context_metadata');

    expect($metadata['conversation_id'] ?? null)->toBeNull()
        ->and($metadata['context_summary'] ?? null)->toBeNull();
});

it('switches to the selected conversation thread while open', function (): void {
    $this->resolver->contexts['conversation-1'] = [
        'title' => 'Sari',
        'summary' => 'Konteks Sari.',
    ];
    $this->resolver->contexts['conversation-2'] = [
        'title' => 'Budi',
        'summary' => 'Konteks Budi.',
    ];

    $component = Livewire::test(InboxAssistantPanel::class, [
        'conversationId' => 'conversation-1',
    ])->call('toggle');

    $firstThread = $component->instance()->activeThreadId;

    $component->dispatch('converse:conversation-selected', conversationId: 'conversation-2')
        ->assertSet('open', true)
        ->assertSet('contextLabel', 'Budi');

    expect($component->instance()->activeThreadId)->not->toBe($firstThread)
        ->and(ConverseThread::query()->count())->toBe(2);
});

it('drops the previous customer context when the new conversation fails closed', function (): void {
    $this->resolver->contexts['conversation-1'] = [
        'title' => 'Sari',
        'summary' => 'Konteks Sari.',
    ];

    $component = Livewire::test(InboxAssistantPanel::class, [
        'conversationId' => 'conversation-1',
    ])->call('toggle');

    $component->dispatch('converse:conversation-selected', conversationId: 'conversation-unknown')
        ->assertSet('open', true)
        ->assertSet('contextAvailable', false)
        ->assertSet('contextLabel', null);

    $active = $component->instance()->activeThreadId;
    $row = ConverseThread::query()
        ->get()
        ->first(fn (ConverseThread $candidate): bool => $candidate->toThread()->id() === $active);

    $metadata = $row?->getAttribute('context_metadata');

    expect($metadata)->toBeArray()
        ->and($metadata['conversation_id'] ?? null)->toBeNull()
        ->and($metadata['context_summary'] ?? null)->toBeNull();
});

it('opens immediately when the inbox mounts it as an open panel', function (): void {
    $component = Livewire::test(InboxAssistantPanel::class, [
        'open' => true,
    ])
        ->assertSet('open', true)
        ->assertSet('enabled', true);

    expect($component->instance()->activeThreadId)->not->toBeNull();
});

it('asks the inbox page to remove the panel when closed', function (): void {
    Livewire::test(InboxAssistantPanel::class, ['open' => true])
        ->call('close')
        ->assertSet('open', false)
        ->assertDispatched('converse:inbox-assistant-closed');
});

it('uses the configured inbox title and placeholder', function (): void {
    config()->set('filament-converse.inbox.title', 'Asisten Reken');
    config()->set('filament-converse.inbox.placeholder', 'Tanyakan tentang pelanggan ini...');

    $component = Livewire::test(InboxAssistantPanel::class)
        ->assertSee('Asisten Reken');

    expect($component->instance()->title())->toBe('Asisten Reken')
        ->and($component->instance()->placeholder())->toBe('Tanyakan tentang pelanggan ini...');
});
