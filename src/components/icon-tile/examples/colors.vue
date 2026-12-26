<script lang="ts" setup>
import IconTile from '../icon-tile.vue'

const variants = ['solid', 'soft', 'outline', 'frame', 'inverted'] as const
const colors = ['default', 'accent', 'neutral', 'info', 'success', 'warning', 'error'] as const
</script>

<template>
  <div class="grid grid-cols-7 gap-3 items-center">
    <template v-for="variant in variants" :key="variant">
      <IconTile
        v-for="color in colors"
        :key="color"
        :variant="variant"
        :color="color"
        icon="ri:bank-card-line"
      />
    </template>
  </div>
</template>
