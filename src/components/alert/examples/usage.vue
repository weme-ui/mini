<script lang="ts" setup>
import Alert from '../alert.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <Alert
      class="w-full"
      status="warning"
      title="Payment failed"
      description="The card ending in 4242 was declined. Update billing to keep the workspace active."
    />
  </div>
</template>
