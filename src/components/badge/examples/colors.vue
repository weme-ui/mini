<script lang="ts" setup>
import Badge from '../badge.vue'

const variants = ['solid', 'soft', 'outline', 'inverted'] as const
const colors = ['default', 'accent', 'neutral', 'info', 'success', 'warning', 'error'] as const
</script>

<template>
  <div class="grid grid-cols-7 gap-3 place-items-center">
    <template v-for="variant in variants" :key="variant">
      <Badge
        v-for="color in colors"
        :key="color"
        :label="color"
        :color="color"
        :variant="variant"
      />
    </template>
  </div>
</template>
