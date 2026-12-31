<script lang="ts" setup>
import ChartConfigProvider from '../../chart-config-provider/chart-config-provider.vue'
import DonutChart from '../donut-chart.vue'

const data = [
  { label: '直接', value: 42 },
  { label: '搜索', value: 28 },
  { label: '推荐', value: 18 },
  { label: '其他', value: 12 },
]
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <ChartConfigProvider>
      <DonutChart
        class="w-full"
        :data="data"
        :height="240"
        :container="{ ariaLabel: '流量来源' }"
        :tooltip-template="(d: (typeof data)[number]) => `${d.label}: ${d.value}`"
      />
    </ChartConfigProvider>
  </div>
</template>
