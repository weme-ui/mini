<script lang="ts" setup>
import ChartConfigProvider from '../../chart-config-provider/chart-config-provider.vue'
import HeatmapChart from '../heatmap-chart.vue'

const data = Array.from({ length: 84 }, (_, i) => ({
  label: `${i + 1}日`,
  value: i % 6 === 0 ? null : ((i * 3) % 11) + (i % 5),
}))
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <ChartConfigProvider>
      <HeatmapChart
        class="w-full"
        :data="data"
        :container="{ ariaLabel: '近期活跃，含空单元格' }"
      />
    </ChartConfigProvider>
  </div>
</template>
