<script lang="ts" setup generic="D extends HeatmapChartData">
import type { HeatmapConfigInterface } from '@unovis/ts'
import type { HeatmapChartData, HeatmapChartProps } from './heatmap-chart.props'
import { Heatmap } from '@unovis/ts'
import { VisHeatmap, VisSingleContainer, VisTooltip } from '@unovis/vue'
import { reactiveOmit, useElementSize } from '@vueuse/core'
import defu from 'defu'
import { computed, onBeforeMount, ref } from 'vue'
import { useChartTheme } from '~/composables/use-chart-theme'
import { chartThemeToStyle } from '~/utils/chart'
import { DefaultHeatmapChartTheme } from './heatmap-chart.props'

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<HeatmapChartProps<D>>(), {
  valueKey: 'value',
  cellSize: 16,
  cellPadding: 3,
  cellCornerRadius: 3,
})

const delegated = reactiveOmit<Omit<HeatmapConfigInterface<D>, 'value'>>(
  props,
  (value, key) =>
    [
      'container',
      'data',
      'height',
      'numColumns',
      'numRows',
      'theme',
      'tooltipTemplate',
      'valueKey',
      'width',
    ].includes(key) || value === undefined,
)

const containerRef = ref<HTMLElement>()
const { width: observedWidth } = useElementSize(containerRef)

const containerProps = computed(() =>
  defu(props.container ?? {}, {
    sizing: props.numRows != null || props.numColumns != null ? 'extend' : 'fit_width',
  }),
)

const columns = computed(() => {
  if (props.numColumns != null) return props.numColumns

  const total = props.data.length + (props.offset ?? 0)
  if (props.numRows != null) return Math.max(1, Math.ceil(total / props.numRows) || 1)

  const width = typeof props.width === 'number' ? props.width : observedWidth.value
  const margin = props.container?.margin
  const padding = props.container?.padding
  const avail =
    width -
    (margin?.left ?? 0) -
    (margin?.right ?? 0) -
    (padding?.left ?? 0) -
    (padding?.right ?? 0)
  if (!(avail > 0)) return undefined

  const cellWidth = Array.isArray(props.cellSize) ? props.cellSize[0] : props.cellSize
  return Math.max(1, Math.floor((avail + props.cellPadding) / (cellWidth + props.cellPadding)))
})
const rows = computed(() => {
  if (props.numRows != null) return props.numRows
  if (columns.value == null) return undefined
  const total = props.data.length + (props.offset ?? 0)
  return Math.max(1, Math.ceil(total / columns.value) || 1)
})
const triggers = computed(() => ({
  [Heatmap.selectors.cell]: (d: { datum: D }) => props.tooltipTemplate?.(d.datum),
}))
const themeStyle = computed(() => chartThemeToStyle(props.theme))

const value = (d: D) => d[props.valueKey]
const { registerTheme } = useChartTheme()

onBeforeMount(() => {
  registerTheme(DefaultHeatmapChartTheme)
})
</script>

<template>
  <VisSingleContainer
    ref="containerRef"
    v-bind="{ ...$attrs, ...containerProps }"
    :data="data"
    :width="width"
    :height="height"
    :data-slot="$attrs['data-slot'] ?? 'heatmap-chart'"
    :style="themeStyle"
  >
    <VisHeatmap v-bind="delegated" :value="value" :num-rows="rows" :num-columns="columns" />
    <slot />
    <VisTooltip v-if="tooltipTemplate" class-name="text-xs" :triggers="triggers" />
  </VisSingleContainer>
</template>
