<script lang="ts" setup>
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
</script>

<template>
  <div class="flex items-center gap-3">
    <ScrollArea type="always" class="h-48 w-72 rounded-lg border border-default">
      <div class="flex flex-col gap-2 p-3">
        <div v-for="event in events" :key="event" class="rounded bg-muted px-3 py-2 text-sm">
          {{ event }}
        </div>
      </div>
    </ScrollArea>
  </div>
</template>
