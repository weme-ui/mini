<script lang="ts" setup>
import Alert from '../alert.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <Alert
      class="w-full"
      icon="ri:sparkling-line"
      title="Forecast is ready"
      description="The model finished training on last quarter’s invoices."
    />
  </div>
</template>
