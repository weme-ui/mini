<script lang="ts" setup>
import ChartConfigProvider from '../../chart-config-provider/chart-config-provider.vue'
import RadialBarChart from '../radial-bar-chart.vue'

const data = [
  { label: '步行', value: 72 },
  { label: '运动', value: 54 },
  { label: '站立', value: 88 },
]
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <ChartConfigProvider>
      <RadialBarChart
        class="w-full"
        :data="data"
        :height="240"
        :max-value="100"
        :container="{ ariaLabel: '今日活动' }"
        :tooltip-template="(d: (typeof data)[number]) => `${d.label}: ${d.value}`"
      />
    </ChartConfigProvider>
  </div>
</template>
