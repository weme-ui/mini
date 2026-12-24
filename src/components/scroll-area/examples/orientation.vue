<script lang="ts" setup>
import ScrollArea from '../scroll-area.vue'

const items = Array.from({ length: 12 }, (_, index) => `Item ${index + 1}`)
</script>

<template>
  <div class="flex items-center gap-3">
    <ScrollArea orientation="horizontal" class="h-24 w-64 rounded-lg border border-default">
      <div class="flex w-max gap-2 p-3">
        <div v-for="item in items" :key="item" class="shrink-0 rounded bg-muted px-3 py-2 text-sm">
          {{ item }}
        </div>
      </div>
    </ScrollArea>
  </div>
</template>
