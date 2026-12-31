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
  <div class="flex flex-wrap items-center gap-3 w-full">
    <ChartConfigProvider>
      <RadialBarChart
        class="w-full"
        :data="data"
        :height="220"
        :max-value="100"
        :container="{ ariaLabel: '今日活动，信息色' }"
        :color="['var(--info-9)', 'var(--info-7)', 'var(--info-5)']"
      />
      <RadialBarChart
        class="w-full"
        :data="data"
        :height="220"
        :max-value="100"
        :container="{ ariaLabel: '今日活动，自定义红色' }"
        :color="['#e11d48', '#fb7185', '#fda4af']"
      />
    </ChartConfigProvider>
  </div>
</template>
