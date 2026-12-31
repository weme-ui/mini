<script lang="ts" setup>
import ChartConfigProvider from '../../chart-config-provider/chart-config-provider.vue'
import HeatmapChart from '../heatmap-chart.vue'

const data = Array.from({ length: 84 }, (_, i) => ({
  label: `${i + 1}日`,
  value: ((i * 3) % 11) + (i % 5),
}))
</script>

<template>
  <div class="flex flex-wrap items-center gap-3 w-full">
    <ChartConfigProvider>
      <HeatmapChart
        class="w-full"
        :data="data"
        :container="{ ariaLabel: '近期活跃，信息色' }"
        :color-range="['var(--info-3)', 'var(--info-6)', 'var(--info-9)', 'var(--info-11)']"
      />
      <HeatmapChart
        class="w-full"
        :data="data"
        :container="{ ariaLabel: '近期活跃，自定义红色' }"
        :color-range="['#ffe4e6', '#fb7185', '#e11d48', '#9f1239']"
      />
    </ChartConfigProvider>
  </div>
</template>
