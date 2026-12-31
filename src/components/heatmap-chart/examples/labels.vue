<script lang="ts" setup>
import ChartConfigProvider from '../../chart-config-provider/chart-config-provider.vue'
import HeatmapChart from '../heatmap-chart.vue'

const data = Array.from({ length: 28 }, (_, i) => ({
  label: `${i + 1}日`,
  value: ((i * 3) % 11) + (i % 5),
}))

const rowLabel = (row: number) => ['一', '二', '三', '四', '五', '六', '日'][row]
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <ChartConfigProvider>
      <HeatmapChart
        class="w-full"
        :data="data"
        :num-rows="7"
        :container="{ ariaLabel: '近四周活跃，带星期标签' }"
        :row-label="rowLabel"
      />
    </ChartConfigProvider>
  </div>
</template>
