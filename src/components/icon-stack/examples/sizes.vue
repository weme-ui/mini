<script lang="ts" setup>
import IconStack from '../icon-stack.vue'

const sizes = ['xs', 'sm', 'md', 'lg'] as const
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <IconStack
      v-for="size in sizes"
      :key="size"
      :size="size"
      icon="ri:inbox-archive-line"
      :aria-label="`Archive ${size}`"
    />
  </div>
</template>
