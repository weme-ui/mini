<script lang="ts" setup>
import LinkOverlay from '../link-overlay.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <div class="relative w-64 rounded-lg border border-default p-4">
      <p class="font-medium">INV-2048</p>
      <p class="mt-1 text-sm text-muted">远航物流 · ¥2,480.00</p>
      <LinkOverlay to="/mini/components" class="mt-3 inline-block">打开发票</LinkOverlay>
    </div>
  </div>
</template>
