<script lang="ts" setup>
import type { ProgressCircleProps } from '../progress-circle.props'
import ProgressCircle from '../progress-circle.vue'

const circles: Array<Pick<ProgressCircleProps, 'modelValue' | 'max' | 'format'>> = [
  {
    modelValue: 64,
    format: { style: 'percent' },
  },
  {
    modelValue: 128,
    max: 200,
    format: { style: 'decimal' },
  },
  {
    modelValue: 12800,
    max: 20000,
    format: { style: 'currency', currency: 'CNY' },
  },
  {
    modelValue: 36.5,
    max: 100,
    format: { style: 'unit', unit: 'gigabyte', unitDisplay: 'short' },
  },
  {
    modelValue: 1280000,
    max: 2000000,
    format: { notation: 'compact', compactDisplay: 'short' },
  },
]
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <ProgressCircle
      v-for="(circle, index) in circles"
      :key="index"
      :model-value="circle.modelValue"
      :max="circle.max"
      :format="circle.format"
    />
  </div>
</template>
