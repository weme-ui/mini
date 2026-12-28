<script lang="ts" setup>
import Link from '../link.vue'

const links = [
  { color: 'default', label: '发票' },
  { color: 'accent', label: '升级' },
  { color: 'neutral', label: '归档' },
  { color: 'info', label: '文档' },
  { color: 'success', label: '回执' },
  { color: 'warning', label: '重试' },
  { color: 'error', label: '争议' },
  { color: 'inverted', label: '支持' },
] as const
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <Link
      v-for="link in links"
      :key="link.color"
      to="/mini/components"
      :color="link.color"
      :label="link.label"
    />
  </div>
</template>
