<script lang="ts" setup>
import Surface from '../surface.vue'

const variants = [
  { variant: 'default', title: 'Invoice summary', body: 'Totals for the current billing cycle.' },
  { variant: 'elevated', title: 'Approval queue', body: 'Three payouts are waiting on finance.' },
  { variant: 'muted', title: 'Archived customers', body: 'Hidden from search until restored.' },
  { variant: 'inverted', title: 'Night audit', body: 'Runs after the last payout of the day.' },
  { variant: 'none', title: 'Inline note', body: 'Sits on the page without its own fill.' },
] as const
</script>

<template>
  <div class="w-full flex flex-col items-center gap-4">
    <Surface
      v-for="item in variants"
      :key="item.variant"
      :variant="item.variant"
      class="w-full rounded-lg p-6 flex flex-col gap-sm"
    >
      <h3
        class="text-base font-semibold"
        :class="item.variant === 'inverted' ? 'text-inverted' : 'text-highlighted'"
      >
        {{ item.title }}
      </h3>
      <p class="text-sm" :class="item.variant === 'inverted' ? 'text-inverted/80' : 'text-muted'">
        {{ item.body }}
      </p>
    </Surface>
  </div>
</template>
