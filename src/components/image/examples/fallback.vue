<script lang="ts" setup>
import Image from '../image.vue'

const fallbackSrc =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 160 96'%3E%3Crect fill='%23e5e7eb' width='160' height='96'/%3E%3Ctext x='80' y='52' text-anchor='middle' fill='%236b7280' font-size='12'%3E%E6%97%A0%E5%9B%9E%E6%89%A7%3C/text%3E%3C/svg%3E"
</script>

<template>
  <div class="flex items-center gap-3">
    <Image
      src="/missing-receipt.png"
      :fallback-src="fallbackSrc"
      :fallback-delay-ms="0"
      width="160"
      height="96"
      class="rounded"
      aria-label="回执不可用"
    />
  </div>
</template>
