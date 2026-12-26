<script lang="ts" setup>
import Link from '../link.vue'

const links = [
  { color: 'default', label: 'Invoice' },
  { color: 'accent', label: 'Upgrade' },
  { color: 'neutral', label: 'Archive' },
  { color: 'info', label: 'Docs' },
  { color: 'success', label: 'Receipt' },
  { color: 'warning', label: 'Retry' },
  { color: 'error', label: 'Dispute' },
  { color: 'inverted', label: 'Support' },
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
