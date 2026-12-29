<script lang="ts" setup>
import Badge from '../../badge/badge.vue'
import Metrics from '../metrics.vue'

const items = [
  {
    icon: 'ri:money-dollar-circle-line',
    iconClass: 'text-success',
    title: '本月回款',
    description: '已入账，不含待清算。',
    value: 12830,
    trend: '+12.4%',
    trendIcon: 'ri:arrow-up-line',
    trendColor: 'success',
  },
  {
    icon: 'ri:wallet-3-line',
    iconClass: 'text-success',
    title: '可用余额',
    description: '可随时提到结算账户。',
    value: 8216.5,
    trend: '+3.1%',
    trendIcon: 'ri:arrow-up-line',
    trendColor: 'success',
  },
  {
    icon: 'ri:time-line',
    iconClass: 'text-warning',
    title: '待结算',
    description: '财务还没打款。',
    value: 3620,
    trend: '8 笔',
    trendIcon: 'ri:hourglass-line',
    trendColor: 'warning',
  },
  {
    icon: 'ri:error-warning-line',
    iconClass: 'text-error',
    title: '逾期发票',
    description: '超过账期还没付。',
    value: 4180,
    trend: '2 笔',
    trendIcon: 'ri:arrow-down-line',
    trendColor: 'error',
  },
] as const
</script>

<template>
  <div class="grid grid-cols-[repeat(auto-fit,minmax(min(100%,17.5rem),1fr))] gap-3 w-full">
    <Metrics
      v-for="item in items"
      :key="item.title"
      class="w-full"
      :icon="item.icon"
      :title="item.title"
      :description="item.description"
      :value="item.value"
      :format="{ style: 'currency', currency: 'CNY', currencyDisplay: 'narrowSymbol' }"
      :ui="{ icon: item.iconClass }"
    >
      <template #trend>
        <Badge
          :icon="item.trendIcon"
          :color="item.trendColor"
          variant="soft"
          :label="item.trend"
          size="sm"
        />
      </template>
    </Metrics>
  </div>
</template>
