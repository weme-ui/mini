<script lang="ts" setup>
import Icon from '~/components/icon/icon.vue'
import Alert from '../alert.vue'

const alerts = [
  {
    color: 'default',
    title: 'Draft saved',
    description: 'Your invoice draft is stored locally until you publish it.',
  },
  {
    color: 'accent',
    title: 'New comment',
    description: 'Lin Chen left a note on the Q4 forecast.',
  },
  {
    color: 'neutral',
    title: 'Read-only archive',
    description: 'This project was archived. Restore it to edit again.',
  },
  {
    color: 'info',
    title: 'Export ready',
    description: 'The CSV of March invoices is ready to download.',
  },
  {
    color: 'success',
    title: 'Payout sent',
    description: '¥12,480.00 was transferred to the settlement account.',
  },
  {
    color: 'warning',
    title: 'Seat limit reached',
    description: 'Upgrade the plan before inviting more teammates.',
  },
  {
    color: 'error',
    title: 'Webhook failed',
    description: 'The billing endpoint returned 502 three times in a row.',
  },
] as const

const variants = ['solid', 'soft', 'outline', 'inverted'] as const
</script>

<template>
  <div class="flex flex-col gap-3 w-full">
    <template v-for="variant in variants">
      <div class="text-(xs subtle) flex-(~ y-center) gap-sm font-medium uppercase py-md">
        <Icon name="ri:stack-fill" class="text-default size-4" /> {{ variant }}
      </div>
      <Alert
        v-for="alert in alerts"
        :key="alert.color"
        icon="ri:apple-line"
        :variant="variant"
        :color="alert.color"
        :title="alert.title"
        :description="alert.description"
      />
    </template>
  </div>
</template>
