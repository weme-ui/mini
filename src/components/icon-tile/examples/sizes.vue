<script lang="ts" setup>
import IconTile from '../icon-tile.vue'

const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <IconTile
      v-for="size in sizes"
      :key="size"
      :size="size"
      icon="ri:bank-card-line"
      variant="frame"
      class="rounded-full"
    />
  </div>
</template>
