<script lang="ts" setup>
import ChartConfigProvider from '../../chart-config-provider/chart-config-provider.vue'
import RadialBarChart from '../radial-bar-chart.vue'

const data = [{ label: '完成度', value: 72 }]
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <ChartConfigProvider>
      <RadialBarChart
        class="w-full"
        :data="data"
        :height="240"
        :max-value="100"
        :angle-range="[-Math.PI / 2, Math.PI / 2]"
        :container="{ ariaLabel: '完成度，半圆仪表' }"
        central-label="72%"
        :central-label-offset-y="-15"
      />
    </ChartConfigProvider>
  </div>
</template>
