<script setup>
import { onBeforeUnmount, watch } from 'vue';

const props = defineProps({
    chat: {
        type: Object,
        required: true,
    },
});

const NEAR_BOTTOM_PX = 96;

let element = null;
let observer = null;
let follow = true;

function atBottom(node) {
    return node.scrollHeight - node.scrollTop - node.clientHeight <= NEAR_BOTTOM_PX;
}

function scrollToLatest() {
    if (element) {
        element.scrollTop = element.scrollHeight;
    }
}

function onScroll() {
    if (element) {
        follow = atBottom(element);
    }
}

function onLoad() {
    if (follow) {
        scrollToLatest();
    }
}

function detach() {
    observer?.disconnect();
    observer = null;

    if (element) {
        element.removeEventListener('scroll', onScroll);
        element.removeEventListener('load', onLoad, { capture: true });
    }

    element = null;
}

function attach(node) {
    detach();

    if (! (node instanceof Element)) {
        return;
    }

    element = node;
    follow = true;
    element.addEventListener('scroll', onScroll, { passive: true });
    element.addEventListener('load', onLoad, { capture: true });

    observer = new MutationObserver(() => {
        if (follow) {
            scrollToLatest();
        }
    });
    observer.observe(element, { childList: true, subtree: true, characterData: true });

    requestAnimationFrame(scrollToLatest);
}

watch(
    () => props.chat?.composer?.container?.value ?? props.chat?.composer?.container ?? null,
    attach,
    { immediate: true, flush: 'post' },
);

watch(
    () => props.chat?.streaming,
    (streaming) => {
        if (streaming) {
            follow = true;
            scrollToLatest();
        }
    },
);

onBeforeUnmount(detach);
</script>

<template>
    <span class="fc-transcript-follower" aria-hidden="true"></span>
</template>
