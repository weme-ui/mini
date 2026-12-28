<script lang="ts" setup>
import Icon from '../icon.vue'

const actions = [
  { name: 'ri:search-line', label: '搜索发票' },
  { name: 'ri:filter-3-line', label: '筛选' },
  { name: 'ri:download-line', label: '导出' },
  { name: 'ri:printer-line', label: '打印' },
  { name: 'ri:more-2-line', label: '更多' },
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
