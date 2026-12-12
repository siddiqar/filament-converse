import { createApp } from 'vue';
import ChatApp from './ChatApp.vue';

const mountedApps = new Map();

function readPayload(element) {
    const script = element.querySelector('[data-filament-converse-payload]');

    if (!script) {
        return null;
    }

    try {
        return JSON.parse(script.textContent ?? 'null');
    } catch {
        return null;
    }
}

function readJson(element, key, fallback) {
    const raw = element.dataset[key];

    if (!raw) {
        return fallback;
    }

    try {
        const value = JSON.parse(raw);

        return value ?? fallback;
    } catch {
        return fallback;
    }
}

function cleanupDetached() {
    for (const [element, app] of mountedApps.entries()) {
        if (!element.isConnected) {
            app.unmount();
            mountedApps.delete(element);
        }
    }
}

function mount(element) {
    if (mountedApps.has(element)) {
        return;
    }

    const payload = readPayload(element);

    if (!payload) {
        return;
    }

    const app = createApp(ChatApp, {
        initialPayload: payload,
        rootId: element.dataset.rootId ?? '',
        placeholder: element.dataset.placeholder ?? '',
        initialContextLabel: element.dataset.contextLabel ?? '',
        assistantTitle: element.dataset.assistantTitle ?? 'Asisten',
        emptyCopy: element.dataset.emptyCopy ?? '',
        defaultContextLabel: element.dataset.defaultContext || 'Konteks workspace aktif',
        showHeader: element.dataset.showHeader !== '0',
        suggestions: readJson(element, 'suggestions', []),
        quickCommands: readJson(element, 'quickCommands', []),
        commands: readJson(element, 'commands', []),
    });

    mountedApps.set(element, app);
    app.mount(element);
}

function mountAll() {
    cleanupDetached();

    document.querySelectorAll('[data-filament-converse]').forEach((element) => {
        if (element instanceof HTMLElement) {
            mount(element);
        }
    });
}

document.addEventListener('DOMContentLoaded', mountAll);
document.addEventListener('livewire:navigating', cleanupDetached);
document.addEventListener('livewire:navigated', mountAll);
document.addEventListener('livewire:init', () => {
    mountAll();

    window.Livewire?.hook?.('morph.updated', () => {
        queueMicrotask(mountAll);
    });
});

if (document.readyState !== 'loading') {
    mountAll();
}
