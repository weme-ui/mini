<script lang="ts" setup>
import ProgressBar from '../progress-bar.vue'

const sizes = ['sm', 'md', 'lg'] as const
</script>

<template>
  <div class="flex flex-col gap-6 w-full">
    <ProgressBar
      v-for="size in sizes"
      :key="size"
      class="w-full"
      :size="size"
      label="导入客户"
      :model-value="36"
    />
  </div>
</template>
