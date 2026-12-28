<script lang="ts" setup>
import Badge from '~/components/badge/badge.vue'
import IconTile from '~/components/icon-tile/icon-tile.vue'
import Card from '../card.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <Card class="w-full">
      <template #header>
        <IconTile icon="ri:file-list-3-line" variant="soft" color="warning" />
        <div class="flex-1">
          <p class="text-sm font-medium text-highlighted">供应商合同</p>
          <p class="text-xs text-muted">等待财务签字。</p>
        </div>
        <Badge label="待审核" color="warning" size="sm" variant="soft" />
      </template>
      <template #content>第 4.2 条现将滞纳金上限定为每月 1.5%。</template>
    </Card>
  </div>
</template>
