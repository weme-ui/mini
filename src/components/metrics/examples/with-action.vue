<script lang="ts" setup>
import Button from '../../button/button.vue'
import Metrics from '../metrics.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <Metrics
      class="w-full"
      icon="ri:bill-line"
      title="待收款"
      description="林晨 · INV-2048"
      :value="12480"
      :format="{ style: 'currency', currency: 'CNY', currencyDisplay: 'narrowSymbol' }"
    >
      <template #action>
        <Button size="sm" variant="outline" label="查看" />
      </template>
    </Metrics>
  </div>
</template>
