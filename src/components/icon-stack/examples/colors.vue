<script lang="ts" setup>
import IconStack from '../icon-stack.vue'

const stacks = [
  { color: 'default', icon: 'ri:inbox-archive-line', label: '归档' },
  { color: 'accent', icon: 'ri:sparkling-line', label: '预测' },
  { color: 'neutral', icon: 'ri:folder-line', label: '文件' },
  { color: 'info', icon: 'ri:information-line', label: '通知' },
  { color: 'success', icon: 'ri:checkbox-circle-line', label: '已付' },
  { color: 'warning', icon: 'ri:alert-line', label: '即将到期' },
  { color: 'error', icon: 'ri:close-circle-line', label: '失败' },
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
