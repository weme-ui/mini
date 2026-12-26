<script lang="ts" setup>
import Alert from '../alert.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <Alert
      class="w-full"
      dismissible
      close-icon="ri:close-circle-line"
      status="info"
      title="Cookie notice"
      description="We use cookies to keep you signed in and to remember table filters."
    />
  </div>
</template>
