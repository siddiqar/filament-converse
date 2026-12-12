@php($payload = $payload ?? null)
@php($rootId = $rootId ?? 'filament-converse-chat')
@php($placeholder = $placeholder ?? '')
@php($assistantTitle = $assistantTitle ?? (string) config('filament-converse.chat.title', 'Asisten'))
@php($emptyCopy = $emptyCopy ?? (string) config('filament-converse.chat.empty_copy', ''))
@php($suggestions = $suggestions ?? (array) config('filament-converse.chat.suggestions', []))
@php($quickCommands = $quickCommands ?? (array) config('filament-converse.chat.quick_commands', []))
@php($commands = $commands ?? (array) config('filament-converse.chat.commands', []))

@php($showHeader = $showHeader ?? true)

<div
    wire:ignore
    wire:key="{{ $rootId }}"
    class="fc-chat"
    data-filament-converse
    data-root-id="{{ $rootId }}"
    data-placeholder="{{ $placeholder }}"
    data-context-label="{{ $contextLabel ?? '' }}"
    data-default-context="{{ $defaultContextLabel ?? '' }}"
    data-assistant-title="{{ $assistantTitle }}"
    data-empty-copy="{{ $emptyCopy }}"
    data-show-header="{{ $showHeader ? '1' : '0' }}"
    data-suggestions="{{ json_encode($suggestions) }}"
    data-quick-commands="{{ json_encode($quickCommands) }}"
    data-commands="{{ json_encode($commands) }}"
>
    <script type="application/json" data-filament-converse-payload>@json($payload)</script>
</div>
