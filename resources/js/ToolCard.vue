<script setup>
import { computed } from 'vue';
import { argumentRows, formatJson, stateLabel, toolLabel } from './presentation';

const props = defineProps({
    part: {
        type: Object,
        required: true,
    },
});

const title = computed(() => toolLabel(props.part.toolName));

const state = computed(() => stateLabel(props.part.state));

const stateClass = computed(() =>
    props.part.state === 'error' || props.part.state === 'denied'
        ? 'fc-tool-state fc-tool-state--error'
        : 'fc-tool-state',
);

const rows = computed(() => argumentRows(props.part.input));

const output = computed(() => {
    const value = props.part.output ?? props.part.errorText;

    return value === null || value === undefined || value === '' ? null : formatJson(value);
});
</script>

<template>
    <details class="fc-tool">
        <summary class="fc-tool-head">
            <span class="fc-tool-title">{{ title }}</span>
            <span :class="stateClass">{{ state }}</span>
        </summary>

        <dl v-if="rows.length > 0" class="fc-tool-rows">
            <template v-for="row in rows" :key="row.key">
                <dt>{{ row.label }}</dt>
                <dd>{{ row.value }}</dd>
            </template>
        </dl>

        <pre v-if="output" class="fc-tool-output">{{ output }}</pre>
    </details>
</template>
