<script lang="ts" setup>
import ItemCard from '~/components/item-card/item-card.vue'
import ItemCardGroup from '../item-card-group.vue'

const invoices = [
  { id: 'INV-2048', customer: '林晨', amount: '¥12,480.00' },
  { id: 'INV-2049', customer: '周宁', amount: '¥3,260.00' },
  { id: 'INV-2050', customer: '陈可', amount: '¥860.00' },
]
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <ItemCardGroup class="w-full" title="待收款" description="点开一条查看明细">
      <ItemCard
        v-for="invoice in invoices"
        :key="invoice.id"
        icon="ri:bill-line"
        :title="invoice.id"
        :description="`${invoice.customer} · ${invoice.amount}`"
        to="/mini/components"
      />
    </ItemCardGroup>
  </div>
</template>
