<script lang="ts" setup>
import '../../style/scroll-fade.css'
import ScrollArea from '../scroll-area.vue'

const events = [
  '09:12  INV-2048 marked paid',
  '09:18  Payout batch created',
  '09:41  Webhook retry succeeded',
  '10:02  Lin Chen approved INV-2051',
  '10:16  Tax ID updated for Northwind',
  '10:44  Reminder sent to Contoso',
  '11:05  Refund issued for INV-1988',
  '11:27  Export of March invoices ready',
]
const tags = ['Paid', 'Overdue', 'Draft', 'Refunded', 'Disputed', 'Archived', 'Tax hold', 'Manual']
</script>

<template>
  <div class="flex flex-wrap items-center gap-3">
    <ScrollArea
      class="h-48 w-72 rounded-lg border border-default"
      :ui="{ viewport: 'scroll-fade-y' }"
    >
      <div class="flex flex-col gap-2 p-3">
        <div v-for="event in events" :key="event" class="rounded bg-muted px-3 py-2 text-sm">
          {{ event }}
        </div>
      </div>
    </ScrollArea>

    <ScrollArea
      orientation="horizontal"
      class="h-16 w-72 rounded-lg border border-default"
      :ui="{ viewport: 'scroll-fade-x' }"
    >
      <div class="flex w-max gap-2 p-3">
        <div v-for="tag in tags" :key="tag" class="shrink-0 rounded bg-muted px-3 py-2 text-sm">
          {{ tag }}
        </div>
      </div>
    </ScrollArea>
  </div>
</template>
