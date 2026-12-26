<script lang="ts" setup>
import Alert from '../alert.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <Alert
      as="section"
      class="w-full"
      status="success"
      title="Payout queued"
      description="Funds leave tonight at 18:00 UTC."
    />
  </div>
</template>
