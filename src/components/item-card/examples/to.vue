<script lang="ts" setup>
import ItemCard from '../item-card.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <ItemCard
      class="w-full"
      icon="ri:bill-line"
      title="INV-2048"
      description="打开后查看林晨的收款明细。"
      to="/mini/components"
    />
  </div>
</template>
