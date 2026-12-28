<script lang="ts" setup>
import IconTile from '../icon-tile.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <IconTile icon="ri:bank-card-line" />
    <div class="flex flex-col">
      <span class="text-sm font-medium text-highlighted">结算</span>
      <span class="text-xs text-muted">银行卡、打款和税号</span>
    </div>
  </div>
</template>
