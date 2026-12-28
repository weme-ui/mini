<script lang="ts" setup>
import Chip from '../chip.vue'

const chips = [
  { variant: 'default', label: '空闲' },
  { variant: 'accent', label: '精选' },
  { variant: 'neutral', label: '已归档' },
  { variant: 'info', label: '同步中' },
  { variant: 'success', label: '在线' },
  { variant: 'warning', label: '降级' },
  { variant: 'error', label: '离线' },
] as const
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <Chip v-for="chip in chips" :key="chip.variant" :variant="chip.variant" :label="chip.label" />
  </div>
</template>
