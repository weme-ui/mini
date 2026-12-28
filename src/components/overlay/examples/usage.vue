<script lang="ts" setup>
import Overlay from '../overlay.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <div class="relative h-40 w-full overflow-hidden rounded-lg border border-default">
      <div class="flex flex-col gap-1 p-4">
        <p class="font-medium">INV-2048</p>
        <p class="text-sm text-muted">林晨 · ¥12,480.00</p>
      </div>
      <Overlay class="absolute" />
    </div>
  </div>
</template>
