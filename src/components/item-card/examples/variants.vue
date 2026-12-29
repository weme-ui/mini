<script lang="ts" setup>
import ItemCard from '../item-card.vue'

const variants = ['default', 'soft', 'outline', 'ghost'] as const
</script>

<template>
  <div class="flex flex-col gap-3 w-full">
    <ItemCard
      v-for="variant in variants"
      :key="variant"
      :variant="variant"
      class="w-full"
      icon="ri:user-line"
      title="周宁"
      description="结算邮箱 zhou.ning@example.com"
    />
  </div>
</template>
