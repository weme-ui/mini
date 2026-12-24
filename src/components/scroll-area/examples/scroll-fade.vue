<script lang="ts" setup>
import '../../style/scroll-fade.css'
import ScrollArea from '../scroll-area.vue'

const items = Array.from({ length: 16 }, (_, index) => `Item ${index + 1}`)
</script>

<template>
  <div class="flex flex-wrap items-center gap-3">
    <ScrollArea
      class="h-48 w-56 rounded-lg border border-default"
      :ui="{ viewport: 'scroll-fade-y' }"
    >
      <div class="flex flex-col gap-2 p-3">
        <div v-for="item in items" :key="item" class="rounded bg-muted px-3 py-2 text-sm">
          {{ item }}
        </div>
      </div>
    </ScrollArea>

    <ScrollArea
      orientation="horizontal"
      class="h-24 w-64 rounded-lg border border-default"
      :ui="{ viewport: 'scroll-fade-x' }"
    >
      <div class="flex w-max gap-2 p-3">
        <div v-for="item in items" :key="item" class="shrink-0 rounded bg-muted px-3 py-2 text-sm">
          {{ item }}
        </div>
      </div>
    </ScrollArea>
  </div>
</template>
