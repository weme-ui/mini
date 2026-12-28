<script lang="ts" setup>
import Badge from '../badge.vue'

const badges = [
  { color: 'default', label: '草稿' },
  { color: 'accent', label: '精选' },
  { color: 'neutral', label: '已归档' },
  { color: 'info', label: '已发送' },
  { color: 'success', label: '已付' },
  { color: 'warning', label: '即将到期' },
  { color: 'error', label: '失败' },
] as const
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <Badge
      v-for="badge in badges"
      :key="badge.color"
      :color="badge.color"
      :label="badge.label"
      variant="soft"
    />
  </div>
</template>
