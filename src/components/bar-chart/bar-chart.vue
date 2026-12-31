<script lang="ts" setup generic="D extends BarChartData">
import type { GroupedBarConfigInterface } from '@unovis/ts'
import type { BarChartData, BarChartProps } from './bar-chart.props'
import { VisXYContainer, VisAxis, VisCrosshair, VisTooltip, VisGroupedBar } from '@unovis/vue'
import { reactiveOmit } from '@vueuse/core'
import { computed, onBeforeMount } from 'vue'
import { useChartTheme } from '~/composables/use-chart-theme'
import { chartDataAccessors, chartThemeToStyle, createDefaultTickFormatter } from '~/utils/chart'
import { DefaultBarChartTheme } from './bar-chart.props'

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
      'container',
      'data',
      'grid',
      'height',
      'theme',
      'tooltipTemplate',
      'width',
      'xKey',
      'yKey',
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
const y = computed(() => chartDataAccessors(data.value, props.yKey))
const themeStyle = computed(() => chartThemeToStyle(props.theme))

const tickFormatter = createDefaultTickFormatter(data.value, props.xKey)
const { registerTheme } = useChartTheme()

onBeforeMount(() => {
  registerTheme(DefaultBarChartTheme)
})
</script>

<template>
  <VisXYContainer
    v-bind="{ ...$attrs, ...containerProps }"
    :data="data"
    :width="width"
    :height="height"
    :data-slot="$attrs['data-slot'] ?? 'bar-chart'"
    :style="themeStyle"
  >
    <VisGroupedBar v-bind="delegated" :x="x" :y="y" />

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
