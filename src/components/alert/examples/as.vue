<script lang="ts" setup>
import Alert from '../alert.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <Alert
      as="section"
      class="w-full"
      status="success"
      title="打款已排队"
      description="资金将于今晚 18:00 UTC 划出。"
    />
  </div>
</template>
