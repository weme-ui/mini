<script lang="ts" setup>
import LinkOverlay from '../link-overlay.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <div class="relative w-56 rounded-lg border border-default p-4">
      <p class="font-medium">Title</p>
      <p class="mt-1 text-sm text-muted">The whole card is clickable.</p>
      <LinkOverlay to="/mini/components" class="mt-3 inline-block"> Read more </LinkOverlay>
    </div>
  </div>
</template>
