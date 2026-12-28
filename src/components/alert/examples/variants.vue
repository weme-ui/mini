<script lang="ts" setup>
import Alert from '../alert.vue'

const variants = ['solid', 'soft', 'outline', 'inverted'] as const
</script>

<template>
  <div class="flex flex-col gap-3 w-full">
    <Alert
      v-for="variant in variants"
      :key="variant"
      :variant="variant"
      status="info"
      title="计划维护"
      description="周日 02:00 UTC，API 请求可能暂停最多 10 分钟。"
    />
  </div>
</template>
