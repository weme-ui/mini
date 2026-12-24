<script lang="ts" setup>
import ScrollArea from '../scroll-area.vue'

const items = Array.from({ length: 16 }, (_, index) => `Item ${index + 1}`)
</script>

<template>
  <div class="flex items-center gap-3">
    <ScrollArea type="always" class="h-48 w-56 rounded-lg border border-default">
      <div class="flex flex-col gap-2 p-3">
        <div v-for="item in items" :key="item" class="rounded bg-muted px-3 py-2 text-sm">
          {{ item }}
        </div>
      </div>
    </ScrollArea>
  </div>
</template>
