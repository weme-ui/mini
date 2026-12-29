<script lang="ts" setup>
import IconTile from '../../icon-tile/icon-tile.vue'
import Metrics from '../metrics.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <Metrics class="w-full" title="可用余额" description="可随时提到结算账户。">
      <template #value>¥82,016.50</template>
      <template #icon>
        <IconTile icon="ri:wallet-3-line" variant="soft" color="success" class="rounded-full" />
      </template>
    </Metrics>
  </div>
</template>
