<script lang="ts" setup>
import Image from '../image.vue'

const src =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 160 96'%3E%3Crect fill='%231f2937' width='160' height='96'/%3E%3C/svg%3E"
</script>

<template>
  <div class="flex items-center gap-3">
    <Image
      :src="src"
      width="160"
      height="96"
      loading="eager"
      class="rounded"
      aria-label="Hero receipt"
    />
  </div>
</template>
