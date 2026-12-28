<script lang="ts" setup>
import LinkOverlay from '../link-overlay.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <div class="relative w-64 rounded-lg border border-default p-4">
      <p class="font-medium">INV-2048</p>
      <p class="mt-1 text-sm text-muted">整张卡片都会打开发票。</p>
      <LinkOverlay as-child class="mt-3 inline-block">
        <a href="/mini/components">打开发票</a>
      </LinkOverlay>
    </div>
  </div>
</template>
