<script lang="ts" setup generic="D extends AreaChartData">
import type { XYContainerConfigInterface } from '@unovis/ts'
import type { AreaChartData, AreaChartProps } from './area-chart.props'
import { VisXYContainer, VisAxis, VisCrosshair, VisArea, VisTooltip, VisScatter } from '@unovis/vue'
import { reactiveOmit } from '@vueuse/core'
import { computed } from 'vue'

const props = withDefaults(defineProps<AreaChartProps<D>>(), {
  axis: false,
  grid: false,
  xKey: 'x',
  yKey: 'value',
  margin: () => ({ top: 0, right: 16, bottom: 32, left: 32 }),
  config: () => ({ gradient: true, line: true }),
})

const delegated = reactiveOmit<XYContainerConfigInterface<D>>(
  props,
  (value, key) =>
    ['axis', 'xKey', 'yKey', 'crosshairTemplate', 'grid', 'config', 'data', 'scatter'].includes(
      key,
    ) || value === undefined,
)

const data = computed(() =>
  props.data.map((d, i) => ({
    ...d,
    x: i + 1,
  })),
)

const scatterConfig = computed(() => {
  if (typeof props.scatter === 'boolean') return {}
  return props.scatter
})

const x = (d: D) => d[props.xKey]
const y = (d: D) => d[props.yKey]

const trickFormat = (tick: number) => data.value.find((d) => d[props.xKey] === tick)?.label ?? tick
</script>

<template>
  <VisXYContainer v-bind="delegated" :data="data" :data-slot="$attrs['data-slot'] ?? 'area-chart'">
    <VisArea v-bind="config" :x="x" :y="y" />
    <VisScatter v-if="scatter" v-bind="scatterConfig" :x="x" :y="y" />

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
