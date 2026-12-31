<script lang="ts" setup>
import AreaChart from '../../area-chart/area-chart.vue'
import ChartConfigProvider from '../chart-config-provider.vue'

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
        class="w-full"
        :data="data"
        :height="240"
        :container="{ ariaLabel: '近六个月回款' }"
        :crosshair-template="(d: (typeof data)[number]) => `${d.value}`"
        axis
      />
    </ChartConfigProvider>
  </div>
</template>
