<script lang="ts" setup>
import Chip from '../chip.vue'

const sizes = ['sm', 'md', 'lg'] as const
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <Chip v-for="size in sizes" :key="size" :size="size" label="Online" variant="success" />
  </div>
</template>
