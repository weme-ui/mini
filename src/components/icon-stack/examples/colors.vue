<script lang="ts" setup>
import IconStack from '../icon-stack.vue'

const colors = ['default', 'accent', 'neutral', 'info', 'success', 'warning', 'error'] as const
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <IconStack
      v-for="color in colors"
      :key="color"
      :color="color"
      icon="ri:inbox-line"
      :aria-label="color"
    />
  </div>
</template>
