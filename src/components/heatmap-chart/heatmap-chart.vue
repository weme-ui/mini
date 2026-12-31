<script lang="ts" setup generic="D extends HeatmapChartData">
import type { HeatmapConfigInterface } from '@unovis/ts'
import type { HeatmapChartData, HeatmapChartProps } from './heatmap-chart.props'
import { Heatmap } from '@unovis/ts'
import { VisHeatmap, VisSingleContainer, VisTooltip } from '@unovis/vue'
import { reactiveOmit, useElementSize } from '@vueuse/core'
import defu from 'defu'
import { computed, ref } from 'vue'

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<HeatmapChartProps<D>>(), {
  valueKey: 'value',
  cellSize: 16,
  cellPadding: 3,
  cellCornerRadius: 3,
})

const containerRef = ref<HTMLElement>()
const { width: observedWidth } = useElementSize(containerRef)

const delegated = reactiveOmit<Omit<HeatmapConfigInterface<D>, 'value'>>(
  props,
  (value, key) =>
    [
      'valueKey',
      'data',
      'tooltipTemplate',
      'width',
      'height',
      'container',
      'numRows',
      'numColumns',
    ].includes(key) || value === undefined,
)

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

const value = (d: D) => d[props.valueKey]
</script>

<template>
  <VisSingleContainer
    ref="containerRef"
    v-bind="{ ...$attrs, ...containerProps }"
    :data="data"
    :width="width"
    :height="height"
    :data-slot="$attrs['data-slot'] ?? 'heatmap-chart'"
  >
    <VisHeatmap v-bind="delegated" :value="value" :num-rows="rows" :num-columns="columns" />
    <slot />
    <VisTooltip v-if="tooltipTemplate" class-name="text-xs" :triggers="triggers" />
  </VisSingleContainer>
</template>
