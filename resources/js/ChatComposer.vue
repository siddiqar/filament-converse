<script setup>
import { computed, nextTick, onMounted, ref, watch } from 'vue';

const MAX_TEXTAREA_HEIGHT = 84;

const props = defineProps({
    chat: {
        type: Object,
        required: true,
    },
    placeholder: {
        type: String,
        default: '',
    },
    commands: {
        type: Array,
        default: () => [],
    },
    streaming: {
        type: Boolean,
        default: false,
    },
});

const fileInput = ref(null);
const textarea = ref(null);
const activeIndex = ref(0);
const dismissedFor = ref('');

const files = computed(() => (Array.isArray(props.chat.composer.files) ? props.chat.composer.files : []));
const rejectedFiles = computed(() => (Array.isArray(props.chat.composer.rejectedFiles) ? props.chat.composer.rejectedFiles : []));
const draft = computed(() => String(props.chat.composer.draft ?? ''));

function resizeTextarea() {
    const element = textarea.value;

    if (!element) {
        return;
    }

    element.style.height = 'auto';
    element.style.height = `${Math.min(element.scrollHeight, MAX_TEXTAREA_HEIGHT)}px`;
}

onMounted(() => nextTick(resizeTextarea));
watch(draft, () => nextTick(resizeTextarea));

const validationErrors = computed(() => {
    const errors = props.chat.validationErrors ?? {};

    return Object.values(errors).flatMap((value) => {
        if (Array.isArray(value)) {
            return value;
        }

        return typeof value === 'string' ? [value] : [];
    });
});

const canSubmit = computed(() => draft.value.trim() !== '' || files.value.length > 0);

const commandMatches = computed(() => {
    if (! draft.value.startsWith('/') || draft.value.includes(' ')) {
        return [];
    }

    const query = draft.value.slice(1).toLowerCase();

    return props.commands
        .filter((command) => String(command.name ?? '').startsWith(query))
        .slice(0, 8);
});

const showCommands = computed(
    () => ! props.streaming && commandMatches.value.length > 0 && dismissedFor.value !== draft.value,
);

function addFiles(event) {
    const selected = event.target?.files;

    if (selected && selected.length > 0) {
        props.chat.composer.addFiles(selected);
    }

    if (event.target) {
        event.target.value = '';
    }
}

function submit() {
    if (!canSubmit.value || props.streaming) {
        return;
    }

    props.chat.composer.submit();
}

function chooseCommand(command) {
    props.chat.composer.draft = `/${command.name} `;
    activeIndex.value = 0;
    dismissedFor.value = '';

    nextTick(() => textarea.value?.focus());
}

function onKeydown(event) {
    if (showCommands.value) {
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();

            const step = event.key === 'ArrowDown' ? 1 : -1;
            const total = commandMatches.value.length;

            activeIndex.value = (activeIndex.value + step + total) % total;

            return;
        }

        if (event.key === 'Tab' || event.key === 'Enter') {
            event.preventDefault();
            chooseCommand(commandMatches.value[activeIndex.value] ?? commandMatches.value[0]);

            return;
        }

        if (event.key === 'Escape') {
            event.preventDefault();
            dismissedFor.value = draft.value;

            return;
        }
    }

    if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
        event.preventDefault();
        submit();
    }
}
</script>

<template>
    <form class="fc-composer" @submit.prevent="submit">
        <div v-if="files.length > 0" class="fc-composer-files">
            <span v-for="file in files" :key="`${file.name}-${file.size}`" class="fc-composer-file">
                {{ file.name }}
                <button
                    type="button"
                    class="fc-composer-file-remove"
                    title="Hapus lampiran"
                    @click="chat.composer.removeFile(file)"
                >
                    ×
                </button>
            </span>
        </div>

        <div class="fc-composer-row">
            <div class="fc-input-wrap">
                <div v-if="showCommands" class="fc-command-popup" role="listbox">
                    <button
                        v-for="(command, index) in commandMatches"
                        :key="command.name"
                        type="button"
                        role="option"
                        :aria-selected="index === activeIndex"
                        :class="['fc-command-option', { 'fc-command-option--active': index === activeIndex }]"
                        @mousedown.prevent="chooseCommand(command)"
                    >
                        <span class="fc-command-name">/{{ command.name }}</span>
                        <span v-if="command.args" class="fc-command-args">{{ command.args }}</span>
                        <span class="fc-command-desc">{{ command.description }}</span>
                    </button>
                </div>

                <textarea
                    ref="textarea"
                    v-model="chat.composer.draft"
                    class="fc-textarea"
                    rows="1"
                    :placeholder="placeholder || 'Tulis pesan...'"
                    :disabled="streaming"
                    @input="resizeTextarea"
                    @keydown="onKeydown"
                ></textarea>
            </div>

            <div class="fc-composer-actions">
                <input
                    ref="fileInput"
                    type="file"
                    multiple
                    :accept="chat.composer.accept"
                    class="fc-file-input"
                    @change="addFiles"
                />

                <button
                    type="button"
                    class="fc-icon-button"
                    title="Lampirkan berkas non-PII"
                    :disabled="streaming"
                    @click="fileInput?.click()"
                >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="fc-icon-sm">
                        <path d="m20.5 11.5-8.7 8.7a5 5 0 0 1-7.1-7.1l8.5-8.5a3.3 3.3 0 0 1 4.7 4.7l-8.5 8.5a1.7 1.7 0 0 1-2.4-2.4l7.8-7.8" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                </button>

                <button
                    v-if="streaming"
                    type="button"
                    class="fc-icon-button"
                    title="Hentikan jawaban"
                    @click="chat.cancel()"
                >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="fc-icon-sm">
                        <rect x="7" y="7" width="10" height="10" rx="1.5" />
                    </svg>
                </button>

                <button v-else type="submit" class="fc-icon-button" title="Kirim" :disabled="!canSubmit">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="fc-icon-sm">
                        <path d="m4 4 16 8-16 8 3.5-8L4 4Z" stroke-linejoin="round" />
                    </svg>
                </button>
            </div>
        </div>

        <div class="fc-composer-meta">
            <span>Lampiran gambar, PDF, atau teks non-PII. Ketik / untuk perintah cepat. Enter mengirim, Shift+Enter baris baru.</span>
            <span v-if="files.length > 0">{{ files.length }} lampiran</span>
        </div>

        <p v-for="error in rejectedFiles" :key="`rejected-${error.file?.name ?? error.reason}`" class="fc-validation">
            {{ error.file?.name ?? 'Berkas' }}: {{ error.reason }}
        </p>

        <p v-for="error in validationErrors" :key="error" class="fc-validation">{{ error }}</p>

        <p v-if="chat.waitingSeconds > 0" class="fc-validation">
            Menunggu giliran jawaban… {{ chat.waitingSeconds }} detik.
        </p>
    </form>
</template>
