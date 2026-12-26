<script lang="ts" setup>
import Alert from '../alert.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <Alert
      class="w-full"
      to="/mini/components"
      status="success"
      title="Invoice INV-2048 paid"
      description="Open the receipt to download the PDF."
    >
      <template #overlay>
        <a href="/mini/components" aria-label="Open invoice INV-2048" />
      </template>
    </Alert>
  </div>
</template>
