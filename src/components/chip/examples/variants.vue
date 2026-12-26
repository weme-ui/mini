<script lang="ts" setup>
import Chip from '../chip.vue'

const chips = [
  { variant: 'default', label: 'Idle' },
  { variant: 'accent', label: 'Featured' },
  { variant: 'neutral', label: 'Archived' },
  { variant: 'info', label: 'Syncing' },
  { variant: 'success', label: 'Online' },
  { variant: 'warning', label: 'Degraded' },
  { variant: 'error', label: 'Offline' },
] as const
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <Chip v-for="chip in chips" :key="chip.variant" :variant="chip.variant" :label="chip.label" />
  </div>
</template>
