<script lang="ts" setup>
import IconStack from '../icon-stack.vue'

const stacks = [
  { color: 'default', icon: 'ri:inbox-archive-line', label: 'Archive' },
  { color: 'accent', icon: 'ri:sparkling-line', label: 'Forecast' },
  { color: 'neutral', icon: 'ri:folder-line', label: 'Files' },
  { color: 'info', icon: 'ri:information-line', label: 'Notice' },
  { color: 'success', icon: 'ri:checkbox-circle-line', label: 'Paid' },
  { color: 'warning', icon: 'ri:alert-line', label: 'Due soon' },
  { color: 'error', icon: 'ri:close-circle-line', label: 'Failed' },
] as const
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <IconStack
      v-for="stack in stacks"
      :key="stack.color"
      :color="stack.color"
      :icon="stack.icon"
      :aria-label="stack.label"
    />
  </div>
</template>
