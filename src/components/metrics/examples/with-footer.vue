<script lang="ts" setup>
import Metrics from '../metrics.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <Metrics
      class="w-full"
      title="本月回款"
      description="已入账，不含待清算。"
      :value="12830"
      :format="{ style: 'currency', currency: 'CNY', currencyDisplay: 'narrowSymbol' }"
    >
      <template #trend>+12.4%</template>
      <template #footer>较上月同期多收 ¥1,420.00</template>
    </Metrics>
  </div>
</template>
