<script lang="ts" setup>
import ProgressBar from '../progress-bar.vue'

const bars = [
  { color: 'default', label: '排队中' },
  { color: 'accent', label: '精选同步' },
  { color: 'neutral', label: '归档备份' },
  { color: 'info', label: '对账中' },
  { color: 'success', label: '已完成' },
  { color: 'warning', label: '即将超时' },
  { color: 'error', label: '上传失败' },
] as const
</script>

<template>
  <div class="flex flex-col gap-6 w-full">
    <ProgressBar
      v-for="bar in bars"
      :key="bar.color"
      class="w-full"
      :color="bar.color"
      :label="bar.label"
      :model-value="48"
    />
  </div>
</template>
