<script lang="ts" setup>
import Empty from '../empty.vue'

const sizes = ['sm', 'md', 'lg'] as const
</script>

<template>
  <div class="flex flex-wrap gap-3 items-stretch w-full">
    <div v-for="size in sizes" :key="size" class="flex-1 min-w-40 min-h-40">
      <Empty
        icon="ri:inbox-line"
        :size="size"
        title="Inbox zero"
        description="No payout requests need review."
      />
    </div>
  </div>
</template>
