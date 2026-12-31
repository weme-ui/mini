<script lang="ts" setup>
import ChartConfigProvider from '../../chart-config-provider/chart-config-provider.vue'
import LineChart from '../line-chart.vue'

const data = [
  { label: '1月', value: [38, 51, 29] },
  { label: '2月', value: [71, 46, 58] },
  { label: '3月', value: [44, 63, 37] },
  { label: '4月', value: [82, 55, 69] },
  { label: '5月', value: [57, 74, 41] },
  { label: '6月', value: [91, 68, 77] },
]
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <ChartConfigProvider>
      <LineChart
        class="w-full"
        :data="data"
        :height="220"
        :container="{
          ariaLabel: '近六个月回款',
          margin: { top: 0, bottom: 0, left: 0, right: 0 },
        }"
        :crosshair-template="
          (d: (typeof data)[number]) => `${d.label}回款: ${d.value.join(' / ')} 万元`
        "
        axis
      />
    </ChartConfigProvider>
  </div>
</template>
