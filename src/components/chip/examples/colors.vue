<script lang="ts" setup>
import Chip from '../chip.vue'

const chips = [
  { color: 'default', label: '空闲' },
  { color: 'accent', label: '精选' },
  { color: 'neutral', label: '已归档' },
  { color: 'info', label: '同步中' },
  { color: 'success', label: '在线' },
  { color: 'warning', label: '降级' },
  { color: 'error', label: '离线' },
] as const
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <Chip v-for="chip in chips" :key="chip.color" :color="chip.color" :label="chip.label" />
  </div>
</template>
