<script lang="ts" setup>
import type { MetricsProps } from '../metrics.props'
import Metrics from '../metrics.vue'

const items: Array<Pick<MetricsProps, 'title' | 'description' | 'value' | 'format'>> = [
  {
    title: '本月回款',
    description: '按默认小数格式显示。',
    value: 12830,
  },
  {
    title: '可用余额',
    description: '按人民币金额显示。',
    value: 8216.5,
    format: { style: 'currency', currency: 'CNY', currencyDisplay: 'narrowSymbol' },
  },
  {
    title: '回款完成率',
    description: '按百分比显示。',
    value: 0.764,
    format: { style: 'percent', maximumFractionDigits: 1 },
  },
  {
    title: '本季成交额',
    description: '按紧凑计数显示。',
    value: 1280000,
    format: { notation: 'compact', compactDisplay: 'short' },
  },
]
</script>

<template>
  <div class="grid grid-cols-[repeat(auto-fit,minmax(min(100%,17.5rem),1fr))] gap-3 w-full">
    <Metrics
      v-for="item in items"
      :key="item.title"
      class="w-full"
      :title="item.title"
      :description="item.description"
      :value="item.value"
      :format="item.format"
    />
  </div>
</template>
