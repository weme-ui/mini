<script lang="ts" setup generic="D extends AreaChartData">
import type { AreaConfigInterface } from '@unovis/ts'
import type { AreaChartData, AreaChartProps } from './area-chart.props'
import { VisXYContainer, VisAxis, VisCrosshair, VisArea, VisTooltip, VisScatter } from '@unovis/vue'
import { reactiveOmit } from '@vueuse/core'
import { computed, onBeforeMount } from 'vue'
import { useChartTheme } from '~/composables/use-chart-theme'
import { chartDataAccessors, createDefaultTickFormatter, chartThemeToStyle } from '~/utils/chart'
import { DefaultAreaChartTheme } from './area-chart.props'

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<AreaChartProps<D>>(), {
  axis: false,
  grid: false,
  xKey: 'x',
  yKey: 'value',
  gradient: true,
  line: true,
})

const delegated = reactiveOmit<Omit<AreaConfigInterface<D>, 'x' | 'y'>>(
  props,
  (value, key) =>
    [
      'axis',
      'container',
      'data',
      'grid',
      'height',
      'scatter',
      'theme',
      'tooltipTemplate',
      'width',
      'xKey',
      'yKey',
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
const y = computed(() => chartDataAccessors(data.value, props.yKey))
const themeStyle = computed(() => chartThemeToStyle(props.theme))

const tickFormatter = createDefaultTickFormatter(data.value, props.xKey)
const { registerTheme } = useChartTheme()

onBeforeMount(() => {
  registerTheme(DefaultAreaChartTheme)
})
</script>

<template>
  <VisXYContainer
    v-bind="{ ...$attrs, ...containerProps }"
    :data="data"
    :width="width"
    :height="height"
    :data-slot="$attrs['data-slot'] ?? 'area-chart'"
    :style="themeStyle"
  >
    <VisArea v-bind="delegated" :x="x" :y="y" />
    <VisScatter v-if="scatter" v-bind="scatterProps" :x="x" :y="y" />

    <slot />

    <template v-if="!!axis">
      <VisAxis
        v-if="axis === true || axis === 'x'"
        type="x"
        :tickLine="undefined"
        :grid-line="grid === true || grid === 'x'"
        :tick-format="tickFormatter"
      />
      <VisAxis
        v-if="axis === true || axis === 'y'"
        type="y"
        :tickLine="undefined"
        :grid-line="grid === true || grid === 'y'"
      />
    </template>

    <template v-if="tooltipTemplate">
      <VisTooltip class-name="text-xs" />
      <VisCrosshair v-if="tooltipTemplate" :template="tooltipTemplate" />
    </template>
  </VisXYContainer>
</template>
