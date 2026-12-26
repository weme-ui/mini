<script lang="ts" setup>
import Button from '../button.vue'
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <Button label="Publish invoice" loading />
    <Button
      label="Send reminder"
      loading
      loading-label="Sending…"
      loading-icon="ri:loader-3-line"
    />
  </div>
</template>
