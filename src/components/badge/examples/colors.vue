<script lang="ts" setup>
import Badge from '../badge.vue'

const badges = [
  { color: 'default', label: 'Draft' },
  { color: 'accent', label: 'Featured' },
  { color: 'neutral', label: 'Archived' },
  { color: 'info', label: 'Sent' },
  { color: 'success', label: 'Paid' },
  { color: 'warning', label: 'Due soon' },
  { color: 'error', label: 'Failed' },
] as const
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <Badge
      v-for="badge in badges"
      :key="badge.color"
      :color="badge.color"
      :label="badge.label"
      variant="soft"
    />
  </div>
</template>
