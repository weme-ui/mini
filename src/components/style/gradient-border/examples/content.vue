<script lang="ts" setup>
const contents = [
  { name: 'Starter', class: 'gradient-content-default' },
  { name: 'Growth', class: 'gradient-content-elevated' },
  { name: 'Paused', class: 'gradient-content-muted' },
  { name: 'Night', class: 'gradient-content-inverted' },
  { name: 'Featured', class: 'gradient-content-accent-2' },
] as const
</script>

<template>
  <div class="flex flex-wrap items-center gap-3">
    <div
      v-for="content in contents"
      :key="content.name"
      class="gradient-border-diagonal min-w-28 rounded-lg p-4 text-sm"
      :class="[content.class, content.name === 'Night' ? 'text-inverted' : '']"
    >
      {{ content.name }}
    </div>
  </div>
</template>
