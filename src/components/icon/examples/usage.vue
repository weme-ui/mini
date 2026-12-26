<script lang="ts" setup>
import Icon from '../icon.vue'

const actions = [
  { name: 'ri:search-line', label: 'Search invoices' },
  { name: 'ri:filter-3-line', label: 'Filter' },
  { name: 'ri:download-line', label: 'Export' },
  { name: 'ri:printer-line', label: 'Print' },
  { name: 'ri:more-2-line', label: 'More' },
] as const
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <Icon
      v-for="action in actions"
      :key="action.name"
      :name="action.name"
      class="size-5"
      :aria-label="action.label"
      :aria-hidden="false"
    />
  </div>
</template>
