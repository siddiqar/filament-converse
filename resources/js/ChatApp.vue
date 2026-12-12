<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { Chat } from '@laravel/converse-vue';
import ApprovalCard from './ApprovalCard.vue';
import ChatComposer from './ChatComposer.vue';
import MessageItem from './MessageItem.vue';
import TranscriptFollower from './TranscriptFollower.vue';

const props = defineProps({
    initialPayload: {
        type: Object,
        required: true,
    },
    rootId: {
        type: String,
        required: true,
    },
    placeholder: {
        type: String,
        default: '',
    },
    initialContextLabel: {
        type: String,
        default: '',
    },
    assistantTitle: {
        type: String,
        default: 'Asisten',
    },
    defaultContextLabel: {
        type: String,
        default: 'Konteks workspace aktif',
    },
    emptyCopy: {
        type: String,
        default: '',
    },
    showHeader: {
        type: Boolean,
        default: true,
    },
    suggestions: {
        type: Array,
        default: () => [],
    },
    quickCommands: {
        type: Array,
        default: () => [],
    },
    commands: {
        type: Array,
        default: () => [],
    },
});

const payload = ref(props.initialPayload);
const contextLabel = ref(props.initialContextLabel);

function onPayload(event) {
    const detail = event?.detail ?? {};

    if (detail.id !== props.rootId) {
        return;
    }

    if (detail.payload && typeof detail.payload === 'object') {
        payload.value = detail.payload;
    }

    if ('contextLabel' in detail) {
        contextLabel.value = typeof detail.contextLabel === 'string' ? detail.contextLabel : '';
    }
}

function sendSuggestion(chat, text) {
    chat.composer.submit(text);
}

onMounted(() => window.addEventListener('filament-converse:payload', onPayload));
onBeforeUnmount(() => window.removeEventListener('filament-converse:payload', onPayload));
</script>

<template>
    <div class="fc-chat-app">
        <Chat :chat="payload" :anchor-prompts="false" v-slot="chat">
            <header v-if="showHeader" class="fc-chat-head">
                <div class="fc-chat-head-main">
                    <span class="fc-chat-avatar" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="fc-icon-sm">
                            <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" stroke-linecap="round" />
                            <circle cx="12" cy="12" r="3.25" />
                        </svg>
                    </span>

                    <div>
                        <p class="fc-chat-title">{{ assistantTitle }}</p>
                        <p class="fc-chat-subtitle">
                            <template v-if="contextLabel">{{ contextLabel }}</template>
                            <template v-else>{{ defaultContextLabel }}</template>
                        </p>
                    </div>
                </div>

                <div class="fc-chat-status">
                    <span
                        :class="['fc-chat-status-dot', { 'fc-chat-status-dot--streaming': chat.streaming }]"
                    ></span>
                    <span>{{ chat.streaming ? 'Menjawab…' : (chat.status === 'error' ? 'Gagal' : 'Siap') }}</span>
                </div>
            </header>

            <div class="fc-transcript" :ref="chat.composer.container">
                <template v-if="chat.messages.length === 0 && !chat.streaming">
                    <div class="fc-empty">
                        <span class="fc-empty-icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" class="fc-icon-lg">
                                <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" stroke-linecap="round" />
                                <circle cx="12" cy="12" r="3.25" />
                            </svg>
                        </span>

                        <p class="fc-empty-title">Mulai percakapan</p>
                        <p v-if="emptyCopy" class="fc-empty-copy">{{ emptyCopy }}</p>

                        <div v-if="suggestions.length > 0" class="fc-suggestions">
                            <button
                                v-for="suggestion in suggestions"
                                :key="suggestion"
                                type="button"
                                class="fc-suggestion"
                                @click="sendSuggestion(chat, suggestion)"
                            >
                                {{ suggestion }}
                            </button>
                        </div>

                        <div v-if="quickCommands.length > 0" class="fc-quick-commands">
                            <button
                                v-for="quick in quickCommands"
                                :key="quick.command"
                                type="button"
                                class="fc-quick-command"
                                @click="sendSuggestion(chat, quick.command)"
                            >
                                {{ quick.label }}
                            </button>
                        </div>
                    </div>
                </template>

                <MessageItem
                    v-for="message in chat.messages"
                    :key="message.key"
                    :message="message"
                    :is-awaiting-content="chat.isAwaitingContent"
                />

                <ApprovalCard
                    v-for="approval in chat.pendingApprovals"
                    :key="approval.id"
                    :approval="approval"
                    :disabled="!chat.can.approve || chat.streaming || Boolean(chat.decisions?.[approval.id])"
                    @approve="chat.approve(approval.id)"
                    @reject="chat.reject(approval.id)"
                />

                <div :style="chat.composer.spacerStyle"></div>

                <TranscriptFollower :chat="chat" />
            </div>

            <div v-if="chat.error" class="fc-error">
                <span>{{ chat.error }}</span>
                <button type="button" class="fc-error-clear" @click="chat.clearError">Tutup</button>
            </div>

            <ChatComposer
                :chat="chat"
                :commands="commands"
                :placeholder="placeholder"
                :streaming="chat.streaming"
            />
        </Chat>
    </div>
</template>
