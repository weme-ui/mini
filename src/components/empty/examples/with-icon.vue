<script lang="ts" setup>
import Empty from '../empty.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-full min-h-48">
    <Empty
      :icon="{ icon: 'ri:search-line', variant: 'soft', color: 'neutral', size: 'lg' }"
      title="No matching customers"
      description="Try a company name, tax ID, or billing email."
    />
  </div>
</template>
