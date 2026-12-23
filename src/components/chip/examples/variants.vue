<script lang="ts" setup>
import Chip from '../chip.vue'

const variants = ['default', 'accent', 'neutral', 'info', 'success', 'warning', 'error'] as const
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <Chip v-for="variant in variants" :key="variant" :variant="variant" :label="variant" />
  </div>
</template>
