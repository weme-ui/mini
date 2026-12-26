<script lang="ts" setup>
import Button from '~/components/button/button.vue'
import Card from '../card.vue'
</script>

<template>
  <div class="flex items-stretch gap-3 w-full">
    <Card
      class="w-full"
      icon="ri:bank-card-line"
      title="March settlement"
      description="Payout scheduled for 31 Mar."
    >
      <template #actions>
        <Button variant="outline" size="sm" label="Download" />
      </template>

      <template #content>
        Net amount ¥48,210.00 after fees. 126 invoices were included in this batch.
      </template>

      <template #footer>
        <Button color="accent" size="sm" label="View invoices" />
      </template>
    </Card>
  </div>
</template>
