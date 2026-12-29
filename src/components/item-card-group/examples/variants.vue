<script lang="ts" setup>
import ItemCard from '~/components/item-card/item-card.vue'
import ItemCardGroup from '../item-card-group.vue'

const variants = ['list', 'grid'] as const
const accounts = [
  { title: '对公账户', description: '尾号 4821' },
  { title: '税款专户', description: '尾号 1906' },
  { title: '备用金', description: '尾号 7730' },
  { title: '保证金', description: '尾号 2548' },
]
</script>

<template>
  <div class="flex flex-col gap-3 w-full">
    <ItemCardGroup
      v-for="variant in variants"
      :key="variant"
      :variant="variant"
      class="w-full"
      :title="variant === 'list' ? '账户列表' : '账户网格'"
    >
      <ItemCard
        v-for="account in accounts"
        :key="account.title"
        icon="ri:bank-card-line"
        :title="account.title"
        :description="account.description"
      />
    </ItemCardGroup>
  </div>
</template>
