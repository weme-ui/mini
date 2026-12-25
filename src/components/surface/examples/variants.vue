<script lang="ts" setup>
import Surface from '../surface.vue'

const variants = ['default', 'elevated', 'muted', 'inverted', 'none'] as const
</script>

<template>
  <div class="w-full flex flex-col items-center gap-4">
    <Surface
      v-for="variant in variants"
      :key="variant"
      :variant="variant"
      class="w-full rounded-lg p-6 flex flex-col gap-sm"
    >
      <h3
        class="text-base font-semibold"
        :class="variant === 'inverted' ? 'text-inverted' : 'text-highlighted'"
      >
        Surface {{ variant }}
      </h3>
      <p class="text-sm text-muted">
        This is a {{ variant }} surface variant. It uses bg-surface styling.
      </p>
    </Surface>
  </div>
</template>
