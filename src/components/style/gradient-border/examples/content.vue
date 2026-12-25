<script lang="ts" setup>
const contents = [
  { name: 'default', class: 'gradient-content-default' },
  { name: 'elevated', class: 'gradient-content-elevated' },
  { name: 'muted', class: 'gradient-content-muted' },
  { name: 'inverted', class: 'gradient-content-inverted' },
  { name: 'accent-2', class: 'gradient-content-accent-2' },
] as const
</script>

<template>
  <div class="flex flex-wrap items-center gap-3">
    <div
      v-for="content in contents"
      :key="content.name"
      class="gradient-border-diagonal min-w-28 rounded-lg p-4 text-sm"
      :class="[content.class, content.name === 'inverted' ? 'text-inverted' : '']"
    >
      {{ content.name }}
    </div>
  </div>
</template>
