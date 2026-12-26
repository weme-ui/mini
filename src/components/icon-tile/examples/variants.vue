<script lang="ts" setup>
import IconTile from '../icon-tile.vue'

const variants = ['solid', 'soft', 'outline', 'frame', 'inverted'] as const
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <IconTile
      v-for="variant in variants"
      :key="variant"
      :variant="variant"
      icon="ri:bank-card-line"
      class="rounded-full"
    />
  </div>
</template>
