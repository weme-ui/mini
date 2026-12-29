<script lang="ts" setup>
import Button from '~/components/button/button.vue'
import ItemCard from '../item-card.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <ItemCard
      class="w-full"
      icon="ri:bill-line"
      title="INV-2048"
      description="林晨 · 待收款 ¥12,480.00"
    >
      <template #action>
        <Button size="sm" variant="outline" label="查看" />
      </template>
    </ItemCard>
  </div>
</template>
