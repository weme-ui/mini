<script lang="ts" setup>
import Alert from '../alert.vue'

const alerts = [
  {
    status: 'info',
    title: 'Invite pending',
    description: 'A join link was sent to finance@acme.com. It expires in 48 hours.',
  },
  {
    status: 'success',
    title: 'Domain verified',
    description: 'mail.acme.com can now send invoices from this workspace.',
  },
  {
    status: 'warning',
    title: 'Usage at 90%',
    description: 'You have 1,200 API calls left in this billing cycle.',
  },
  {
    status: 'error',
    title: 'Sync stopped',
    description: 'The accounting connector lost access. Reconnect to resume imports.',
  },
] as const
</script>

<template>
  <div class="flex flex-col gap-3 w-full">
    <Alert
      v-for="alert in alerts"
      :key="alert.status"
      :status="alert.status"
      :title="alert.title"
      :description="alert.description"
    />
  </div>
</template>
