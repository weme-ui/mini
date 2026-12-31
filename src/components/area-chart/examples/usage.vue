<script lang="ts" setup>
import ChartConfigProvider from '../../chart-config-provider/chart-config-provider.vue'
import AreaChart from '../area-chart.vue'

const data = [
  { label: '1月', value: 42 },
  { label: '2月', value: 58 },
  { label: '3月', value: 51 },
  { label: '4月', value: 73 },
  { label: '5月', value: 66 },
  { label: '6月', value: 84 },
]
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <ChartConfigProvider>
      <AreaChart
        aria-label="近六个月回款"
        class="w-full"
        :data="data"
        :height="240"
        :config="{ gradient: true, line: true }"
        :crosshair-template="(d: (typeof data)[number]) => `${d.label}回款: ${d.value} 万元`"
        axis
      />
    </ChartConfigProvider>
  </div>
</template>
