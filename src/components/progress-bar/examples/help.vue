<script lang="ts" setup>
import ProgressBar from '../progress-bar.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <ProgressBar
      class="w-full"
      label="同步库存"
      help="大约还要 2 分钟。请不要关闭页面。"
      :model-value="72"
    />
  </div>
</template>
