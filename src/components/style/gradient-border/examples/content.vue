<script lang="ts" setup>
const contents = [
  { name: '入门版', class: 'gradient-content-default' },
  { name: '成长版', class: 'gradient-content-elevated' },
  { name: '已暂停', class: 'gradient-content-muted' },
  { name: '夜间', class: 'gradient-content-inverted' },
  { name: '精选', class: 'gradient-content-accent-2' },
] as const
</script>

<template>
  <div class="flex flex-wrap items-center gap-3">
    <div
      v-for="content in contents"
      :key="content.name"
      class="gradient-border-diagonal min-w-28 rounded-lg p-4 text-sm"
      :class="[content.class, content.name === '夜间' ? 'text-inverted' : '']"
    >
      {{ content.name }}
    </div>
  </div>
</template>
