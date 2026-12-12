@use('Filament\Support\Icons\Heroicon')

<x-filament-panels::page>
    @if (! $enabled)
        <div class="fc-notice fc-notice--warning">
            <x-filament::icon :icon="Heroicon::OutlinedExclamationCircle" class="fc-notice-icon" />
            <div>
                <p class="fc-notice-title">Asisten AI belum aktif</p>
                <p class="fc-notice-body">
                    Fitur Asisten AI belum aktif pada langganan workspace ini, atau peran Anda belum memiliki izinnya.
                    Hubungi pemilik workspace untuk mengaktifkannya.
                </p>
            </div>
        </div>
    @else
        <div class="fc-layout">
            <aside class="fc-sidebar">
                <div class="fc-sidebar-head">
                    <div>
                        <p class="fc-sidebar-eyebrow">Riwayat</p>
                        <h2 class="fc-sidebar-title">Percakapan</h2>
                    </div>

                    <x-filament::button
                        size="xs"
                        wire:click="newThread"
                        :icon="Heroicon::OutlinedPlus"
                        wire:loading.attr="disabled"
                        wire:target="newThread"
                    >
                        Baru
                    </x-filament::button>
                </div>

                <div class="fc-thread-list">
                    @forelse ($this->threadSummaries() as $thread)
                        <div
                            wire:key="fc-thread-{{ $thread->id }}"
                            @class([
                                'fc-thread',
                                'fc-thread--active' => $activeThreadId === $thread->id,
                            ])
                        >
                            <button
                                type="button"
                                class="fc-thread-select"
                                wire:click="selectThread('{{ $thread->id }}')"
                            >
                                <span class="fc-thread-title">{{ $thread->title }}</span>

                                <span class="fc-thread-meta">
                                    @if ($thread->contextLabel)
                                        <span class="fc-chip">{{ $thread->contextLabel }}</span>
                                    @endif

                                    @if ($thread->updatedAt)
                                        <span>{{ $thread->updatedAt->diffForHumans(short: true) }}</span>
                                    @endif
                                </span>
                            </button>

                            <button
                                type="button"
                                class="fc-thread-delete"
                                title="Hapus percakapan"
                                wire:click="deleteThread('{{ $thread->id }}')"
                                wire:confirm="Hapus percakapan ini beserta riwayatnya?"
                            >
                                <x-filament::icon :icon="Heroicon::OutlinedTrash" class="fc-icon-sm" />
                            </button>
                        </div>
                    @empty
                        <p class="fc-empty-note">Belum ada percakapan.</p>
                    @endforelse
                </div>
            </aside>

            <section class="fc-main">
                @include('filament-converse::partials.chat-root', [
                    'payload' => $this->chatPayload(),
                    'rootId' => $this->chatRootId(),
                    'placeholder' => $this->placeholder(),
                    'contextLabel' => $this->contextLabel,
                    ...$this->chatCopy(),
                ])
            </section>
        </div>
    @endif
</x-filament-panels::page>
