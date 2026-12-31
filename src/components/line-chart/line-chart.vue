<script lang="ts" setup generic="D extends LineChartData">
import type { LineConfigInterface } from '@unovis/ts'
import type { LineChartData, LineChartProps } from './line-chart.props'
import { VisXYContainer, VisAxis, VisCrosshair, VisLine, VisTooltip, VisScatter } from '@unovis/vue'
import { reactiveOmit } from '@vueuse/core'
import { computed } from 'vue'
import { chartYAccessors } from '~/utils/chart'

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<LineChartProps<D>>(), {
  axis: false,
  grid: true,
  xKey: 'x',
  yKey: 'value',
})

const delegated = reactiveOmit<Omit<LineConfigInterface<D>, 'x' | 'y'>>(
  props,
  (value, key) =>
    [
      'axis',
      'xKey',
      'yKey',
      'crosshairTemplate',
      'grid',
      'data',
      'scatter',
      'width',
      'height',
      'container',
    ].includes(key) || value === undefined,
)

const containerProps = computed(() => props.container ?? {})

const scatterProps = computed(() => {
  if (typeof props.scatter === 'boolean') return {}
  return props.scatter
})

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
    :data-slot="$attrs['data-slot'] ?? 'line-chart'"
  >
    <VisLine v-bind="delegated" :x="x" :y="y" />
    <VisScatter v-if="scatter" v-bind="scatterProps" :x="x" :y="y" />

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
