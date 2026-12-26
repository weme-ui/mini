<script lang="ts" setup>
import Badge from '../badge.vue'
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <Badge label="Verified" icon="ri:shield-check-line" color="success" variant="soft" />
    <Badge icon="ri:attachment-2" aria-label="Has attachment" />
  </div>
</template>
