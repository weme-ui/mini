<script lang="ts" setup>
import Image from '../image.vue'

const src =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 160 96'%3E%3Crect fill='%231f2937' width='160' height='96'/%3E%3Ccircle cx='128' cy='28' r='12' fill='%23e5e7eb'/%3E%3Cpath d='M0 96 L48 40 L88 72 L120 52 L160 96 Z' fill='%239ca3af'/%3E%3C/svg%3E"
const fits = ['none', 'contain', 'cover', 'fill', 'scale'] as const
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <Image
      v-for="fit in fits"
      :key="fit"
      :src="src"
      :fit="fit"
      width="80"
      height="80"
      class="bg-muted rounded"
      :aria-label="`Receipt ${fit}`"
    />
  </div>
</template>
