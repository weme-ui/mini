<script lang="ts" setup generic="D extends BarChartData">
import type { GroupedBarConfigInterface } from '@unovis/ts'
import type { BarChartData, BarChartProps } from './bar-chart.props'
import { VisXYContainer, VisAxis, VisCrosshair, VisTooltip, VisGroupedBar } from '@unovis/vue'
import { reactiveOmit } from '@vueuse/core'
import { computed } from 'vue'
import { chartYAccessors } from '~/utils/chart'

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<BarChartProps<D>>(), {
  axis: false,
  grid: false,
  xKey: 'x',
  yKey: 'value',
  barPadding: 0.25,
  gradient: true,
  roundedCorners: true,
})

const delegated = reactiveOmit<Omit<GroupedBarConfigInterface<D>, 'x' | 'y'>>(
  props,
  (value, key) =>
    [
      'axis',
      'xKey',
      'yKey',
      'crosshairTemplate',
      'grid',
      'data',
      'width',
      'height',
      'container',
    ].includes(key) || value === undefined,
)

const containerProps = computed(() => props.container ?? {})

const data = computed(() =>
  props.data.map((d, i) => ({
    ...d,
    x: i + 1,
  })),
)

const x = (d: D) => d[props.xKey]
const y = computed(() => chartYAccessors(data.value, props.yKey))

const trickFormat = (tick: number) => data.value.find((d) => d[props.xKey] === tick)?.label ?? tick
</script>

<template>
  <VisXYContainer
    v-bind="{ ...$attrs, ...containerProps }"
    :data="data"
    :width="width"
    :height="height"
    :data-slot="$attrs['data-slot'] ?? 'bar-chart'"
  >
    <VisGroupedBar v-bind="delegated" :x="x" :y="y" />

    <slot />

    <template v-if="!!axis">
      <VisAxis
        v-if="axis === true || axis === 'x'"
        type="x"
        :tickLine="undefined"
        :grid-line="grid === true || grid === 'x'"
        :tick-format="trickFormat"
      />
      <VisAxis
        v-if="axis === true || axis === 'y'"
        type="y"
        :tickLine="undefined"
        :grid-line="grid === true || grid === 'y'"
      />
    </template>

    <template v-if="crosshairTemplate">
      <VisTooltip class-name="text-xs" />
      <VisCrosshair v-if="crosshairTemplate" :template="crosshairTemplate" />
    </template>
  </VisXYContainer>
</template>
