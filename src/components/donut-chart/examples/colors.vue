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
  <div class="flex flex-wrap items-center gap-3 w-full">
    <ChartConfigProvider>
      <DonutChart
        class="w-full"
        :data="data"
        :height="220"
        :container="{ ariaLabel: '流量来源，信息色' }"
        :color="['var(--info-9)', 'var(--info-7)', 'var(--info-5)', 'var(--info-3)']"
      />
      <DonutChart
        class="w-full"
        :data="data"
        :height="220"
        :container="{ ariaLabel: '流量来源，自定义红色' }"
        :color="['#e11d48', '#fb7185', '#fda4af', '#fecdd3']"
      />
    </ChartConfigProvider>
  </div>
</template>
