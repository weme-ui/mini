<script lang="ts" setup generic="D extends DonutChartData">
import type { DonutConfigInterface } from '@unovis/ts'
import type { DonutChartData, DonutChartProps } from './donut-chart.props'
import { Donut } from '@unovis/ts'
import { VisDonut, VisSingleContainer, VisTooltip } from '@unovis/vue'
import { reactiveOmit } from '@vueuse/core'
import { computed } from 'vue'

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<DonutChartProps<D>>(), {
  valueKey: 'value',
  gradient: true,
})

const delegated = reactiveOmit<Omit<DonutConfigInterface<D>, 'value'>>(
  props,
  (value, key) =>
    ['valueKey', 'data', 'tooltipTemplate', 'width', 'height', 'container'].includes(key) ||
    value === undefined,
)

const containerProps = computed(() => props.container ?? {})

const value = (d: D) => d[props.valueKey]
const triggers = computed(() => ({
  [Donut.selectors.segment]: (d: { data: D }) => props.tooltipTemplate?.(d.data),
}))
</script>

<template>
  <VisSingleContainer
    v-bind="{ ...$attrs, ...containerProps }"
    :data="data"
    :width="width"
    :height="height"
    :data-slot="$attrs['data-slot'] ?? 'donut-chart'"
  >
    <VisDonut v-bind="delegated" :value="value" />
    <slot />
    <VisTooltip v-if="tooltipTemplate" class-name="text-xs" :triggers="triggers" />
  </VisSingleContainer>
</template>
