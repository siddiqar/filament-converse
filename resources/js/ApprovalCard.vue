<script setup>
import { computed } from 'vue';
import { argumentRows, toolLabel } from './presentation';

const props = defineProps({
    approval: {
        type: Object,
        required: true,
    },
    disabled: {
        type: Boolean,
        default: false,
    },
});

const emit = defineEmits(['approve', 'reject']);

const reason = computed(() => String(props.approval.reason ?? '').trim());

const action = computed(() => reason.value || toolLabel(props.approval.tool));

const rows = computed(() => argumentRows(props.approval.arguments));
</script>

<template>
    <div class="fc-approval">
        <div class="fc-approval-head">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="fc-icon-sm">
                <path d="M12 9v4M12 17h.01M10.3 3.9 2.6 17.4A2 2 0 0 0 4.3 20h15.4a2 2 0 0 0 1.7-2.6L13.7 3.9a2 2 0 0 0-3.4 0Z" stroke-linejoin="round" />
            </svg>
            <span>Persetujuan diperlukan</span>
        </div>

        <p class="fc-approval-action">{{ action }}</p>

        <table v-if="rows.length > 0" class="fc-approval-table">
            <tbody>
                <tr v-for="row in rows" :key="row.key">
                    <th scope="row">{{ row.label }}</th>
                    <td>{{ row.value }}</td>
                </tr>
            </tbody>
        </table>

        <div class="fc-approval-actions">
            <button type="button" class="fc-button fc-button--success" :disabled="disabled" @click="emit('approve')">
                Setujui
            </button>
            <button type="button" class="fc-button fc-button--danger" :disabled="disabled" @click="emit('reject')">
                Tolak
            </button>
        </div>
    </div>
</template>
