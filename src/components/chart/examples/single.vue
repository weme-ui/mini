<script lang="ts" setup>
import { VisDonut } from '@unovis/vue'
import ChartConfigProvider from '~/components/chart-config-provider/chart-config-provider.vue'
import Chart from '../chart.vue'

const data = [
  { key: '已入账', value: 12830 },
  { key: '待结算', value: 3620 },
  { key: '逾期', value: 4180 },
]
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <ChartConfigProvider>
      <Chart
        class="w-full"
        type="single"
        :data="data"
        :height="220"
        :margin="{ top: 8, bottom: 8, left: 8, right: 8 }"
        :padding="{ top: 0, bottom: 0, left: 0, right: 0 }"
        aria-label="回款构成"
      >
        <VisDonut :value="(d: (typeof data)[number]) => d.value" />
      </Chart>
    </ChartConfigProvider>
  </div>
</template>
