<script lang="ts" setup>
import Link from '../link.vue'

const colors = [
  'default',
  'accent',
  'neutral',
  'info',
  'success',
  'warning',
  'error',
  'inverted',
] as const
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <Link
      v-for="color in colors"
      :key="color"
      to="/mini/components"
      :color="color"
      :label="color"
    />
  </div>
</template>
