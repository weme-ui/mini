<script lang="ts" setup>
import Badge from '~/components/badge/badge.vue'
import Icon from '~/components/icon/icon.vue'
import Breadcrumb from '../breadcrumb.vue'

const items = [
  { label: '工作区', to: '/mini' },
  { label: '结算', to: '/mini/components/' },
  { label: 'INV-2048' },
]
</script>

<template>
  <div class="flex items-center gap-3">
    <Breadcrumb :items="items">
      <template #start>
        <Icon name="ri:bill-line" class="size-4 text-muted" />
      </template>

      <template #default="{ item, active }">
        <span :class="active ? 'font-medium text-highlighted' : ''">{{ item.label }}</span>
      </template>

      <template #separator>
        <Icon name="ri:subtract-line" class="size-3 text-muted" />
      </template>

      <template #end>
        <Badge label="逾期" color="error" size="sm" variant="soft" />
      </template>
    </Breadcrumb>
  </div>
</template>
