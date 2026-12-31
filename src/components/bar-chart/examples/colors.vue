<script lang="ts" setup>
import ChartConfigProvider from '../../chart-config-provider/chart-config-provider.vue'
import BarChart from '../bar-chart.vue'

const data = [
  { label: '1月', value: 42 },
  { label: '2月', value: 58 },
  { label: '3月', value: 51 },
  { label: '4月', value: 73 },
  { label: '5月', value: 66 },
  { label: '6月', value: 84 },
  { label: '7月', value: 90 },
  { label: '8月', value: 78 },
  { label: '9月', value: 65 },
  { label: '10月', value: 53 },
  { label: '11月', value: 48 },
  { label: '12月', value: 62 },
]
</script>

<template>
  <div class="flex flex-wrap items-center gap-3 w-full">
    <ChartConfigProvider>
      <BarChart
        class="w-full"
        :data="data"
        :height="220"
        :container="{
          ariaLabel: '近六个月回款，信息色',
          margin: { top: 0, bottom: 0, left: 0, right: 0 },
        }"
        color="var(--info-9)"
      />
      <BarChart
        class="w-full"
        :data="data"
        :height="220"
        :container="{
          ariaLabel: '近六个月回款，自定义红色',
          margin: { top: 0, bottom: 0, left: 0, right: 0 },
        }"
        color="#e11d48"
      />
    </ChartConfigProvider>
  </div>
</template>
