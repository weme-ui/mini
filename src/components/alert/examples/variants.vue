<script lang="ts" setup>
import Alert from '../alert.vue'

const variants = ['solid', 'soft', 'outline', 'inverted'] as const
</script>

<template>
  <div class="flex flex-col gap-3 w-full">
    <Alert
      v-for="variant in variants"
      :key="variant"
      :variant="variant"
      status="info"
      title="Scheduled maintenance"
      description="API requests may pause for up to 10 minutes on Sunday 02:00 UTC."
    />
  </div>
</template>
