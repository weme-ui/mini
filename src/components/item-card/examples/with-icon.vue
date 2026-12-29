<script lang="ts" setup>
import ItemCard from '../item-card.vue'
</script>

<template>
  <div class="flex flex-col gap-3 w-full">
    <ItemCard
      class="w-full"
      icon="ri:bank-card-line"
      title="对公账户"
      description="尾号 4821 · 招商银行"
    />
    <ItemCard
      class="w-full"
      :icon="{ icon: 'ri:secure-payment-line', variant: 'soft', color: 'success', size: 'md' }"
      title="已开通自动扣款"
      description="每月 5 日从该账户划出服务费"
    />
  </div>
</template>
