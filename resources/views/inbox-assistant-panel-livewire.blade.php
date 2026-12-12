@use('Filament\Support\Icons\Heroicon')

<div
    @class(['fc-inbox-assistant', 'fc-inbox-assistant--disabled' => ! $enabled])
    data-filament-converse-panel
    @if (! $enabled) hidden @endif
>
    @if ($enabled)
        <div class="fc-inbox-assistant-bar">
            <span class="fc-inbox-assistant-icon">
                <x-filament::icon :icon="Heroicon::OutlinedSparkles" class="fc-icon-sm" />
            </span>

            <span class="fc-inbox-assistant-label">{{ $this->title() }}</span>

            @if ($contextLabel)
                <span class="fc-chip">{{ $contextLabel }}</span>
            @endif

            @if ($open)
                <button type="button" class="fc-inbox-assistant-close" wire:click="close" title="Tutup asisten">
                    <x-filament::icon :icon="Heroicon::OutlinedXMark" class="fc-icon-sm" />
                </button>
            @endif
        </div>

        <div @class(['fc-inbox-assistant-body', 'fc-inbox-assistant-body--open' => $open])>
            @if ($open && $conversationId !== null && ! $contextAvailable)
                <div class="fc-notice fc-notice--muted fc-notice--compact">
                    <x-filament::icon :icon="Heroicon::OutlinedInformationCircle" class="fc-notice-icon" />
                    <p class="fc-notice-body">
                        Konteks percakapan ini tidak tersedia untuk workspace aktif. Asisten tetap dapat menjawab
                        pertanyaan umum tanpa membaca percakapan tersebut.
                    </p>
                </div>
            @endif

            @include('filament-converse::partials.chat-root', [
                'payload' => $this->chatPayload(),
                'rootId' => $this->chatRootId(),
                'placeholder' => $this->placeholder(),
                'contextLabel' => $this->contextLabel,
                'showHeader' => false,
            ])
        </div>
    @endif
</div>
