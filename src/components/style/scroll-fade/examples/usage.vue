<script lang="ts" setup>
import '../../scroll-fade.css'

const items = Array.from({ length: 16 }, (_, index) => `Item ${index + 1}`)
</script>

<template>
  <div class="flex flex-wrap items-center gap-3">
    <div class="scroll-fade-y h-48 w-56 overflow-auto rounded-lg border border-default">
      <div class="flex flex-col gap-2 p-3">
        <div v-for="item in items" :key="item" class="rounded bg-muted px-3 py-2 text-sm">
          {{ item }}
        </div>
      </div>
    </div>

    <div class="scroll-fade-x h-24 w-64 overflow-auto rounded-lg border border-default">
      <div class="flex w-max gap-2 p-3">
        <div v-for="item in items" :key="item" class="shrink-0 rounded bg-muted px-3 py-2 text-sm">
          {{ item }}
        </div>
      </div>
    </div>
  </div>
</template>
