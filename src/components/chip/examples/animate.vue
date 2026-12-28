<script lang="ts" setup>
import Chip from '../chip.vue'
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <Chip label="打款进行中" color="error" animate />
    <Chip animate color="success" aria-label="Webhook 正常" />
  </div>
</template>
