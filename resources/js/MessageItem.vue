<script setup>
import { computed } from 'vue';
import { renderStreamingMarkdown } from '@laravel/converse-vue';
import ToolCard from './ToolCard.vue';

const props = defineProps({
    message: {
        type: Object,
        required: true,
    },
    isAwaitingContent: {
        type: Function,
        required: true,
    },
});

const isUser = computed(() => props.message.role === 'user');

const parts = computed(() => (Array.isArray(props.message.parts) ? props.message.parts : []));

function markdown(text) {
    return renderStreamingMarkdown(text ?? '');
}

function isImage(part) {
    return typeof part.mediaType === 'string' && part.mediaType.startsWith('image/');
}

function fileLabel(part) {
    return part.filename || 'Lampiran';
}
</script>

<template>
    <article :class="['fc-message', isUser ? 'fc-message--user' : 'fc-message--assistant']">
        <span class="fc-message-role">{{ isUser ? 'Anda' : 'Asisten' }}</span>

        <div class="fc-bubble">
            <div v-if="isAwaitingContent(message)" class="fc-thinking" aria-label="Asisten sedang menyusun jawaban">
                <span></span><span></span><span></span>
            </div>

            <div v-else-if="parts.length === 0" class="fc-parts">
                <div v-if="message.content" v-html="markdown(message.content)"></div>
            </div>

            <div v-else class="fc-parts">
                <template v-for="(part, index) in parts" :key="`${message.key}-${index}`">
                    <div v-if="part.type === 'text'" v-html="markdown(part.text)"></div>

                    <details v-else-if="part.type === 'reasoning'" class="fc-reasoning">
                        <summary>Proses berpikir</summary>
                        <div class="fc-reasoning-body" v-html="markdown(part.text)"></div>
                    </details>

                    <ToolCard v-else-if="part.type === 'dynamic-tool'" :part="part" />

                    <div v-else-if="part.type === 'provider-tool'" class="fc-tool">
                        <div class="fc-tool-head">
                            <span>{{ part.toolName }}</span>
                            <span class="fc-tool-state">{{ part.state }}</span>
                        </div>
                    </div>

                    <a
                        v-else-if="part.type === 'source-url'"
                        :href="part.url"
                        target="_blank"
                        rel="noreferrer noopener"
                        class="fc-source"
                    >
                        {{ part.title || part.url }}
                    </a>

                    <div v-else-if="part.type === 'file'" class="fc-file-part">
                        <img
                            v-if="isImage(part) && part.url"
                            :src="part.url"
                            :alt="fileLabel(part)"
                            class="fc-attachment-image"
                            loading="lazy"
                        />

                        <a
                            v-else-if="part.url"
                            :href="part.url"
                            target="_blank"
                            rel="noreferrer noopener"
                            class="fc-file"
                        >
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="fc-icon-sm">
                                <path d="M14 3v5h5M7 3h7l5 5v13H7z" stroke-linejoin="round" />
                            </svg>
                            <span class="fc-file-name">{{ fileLabel(part) }}</span>
                        </a>

                        <span v-else class="fc-file">
                            <span class="fc-file-name">{{ fileLabel(part) }}</span>
                        </span>
                    </div>
                </template>
            </div>

            <p v-if="message.error" class="fc-message-error">{{ message.error }}</p>
        </div>
    </article>
</template>
