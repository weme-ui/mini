<script lang="ts" setup>
import { VisAxis, VisLine } from '@unovis/vue'
import ChartConfigProvider from '~/components/chart-config-provider/chart-config-provider.vue'
import Chart from '../chart.vue'

const data = [
  { x: 1, y: 42 },
  { x: 2, y: 58 },
  { x: 3, y: 51 },
  { x: 4, y: 73 },
  { x: 5, y: 66 },
  { x: 6, y: 84 },
]
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <ChartConfigProvider>
      <Chart
        class="w-full"
        :data="data"
        :height="220"
        :margin="{ top: 16, bottom: 32, left: 40, right: 16 }"
        :padding="{ top: 0, bottom: 0, left: 0, right: 0 }"
        aria-label="近六个月回款"
      >
        <VisLine :x="(d: (typeof data)[number]) => d.x" :y="(d: (typeof data)[number]) => d.y" />
        <VisAxis type="x" />
        <VisAxis type="y" />
      </Chart>
    </ChartConfigProvider>
  </div>
</template>
