<script lang="ts" setup>
import type { ProgressBarProps } from '../progress-bar.props'
import ProgressBar from '../progress-bar.vue'

const bars: Array<Pick<ProgressBarProps, 'label' | 'modelValue' | 'max' | 'format'>> = [
  {
    label: '上传发票',
    modelValue: 64,
    format: { style: 'percent' },
  },
  {
    label: '已处理订单',
    modelValue: 128,
    max: 200,
    format: { style: 'decimal' },
  },
  {
    label: '本月回款',
    modelValue: 12800,
    max: 20000,
    format: { style: 'currency', currency: 'CNY' },
  },
  {
    label: '已用存储',
    modelValue: 36.5,
    max: 100,
    format: { style: 'unit', unit: 'gigabyte', unitDisplay: 'short' },
  },
  {
    label: '本季成交额',
    modelValue: 1280000,
    max: 2000000,
    format: { notation: 'compact', compactDisplay: 'short' },
  },
]
</script>

<template>
  <div class="flex flex-col gap-6 w-full">
    <ProgressBar
      v-for="bar in bars"
      :key="bar.label"
      class="w-full"
      :label="bar.label"
      :model-value="bar.modelValue"
      :max="bar.max"
      :format="bar.format"
    />
  </div>
</template>
