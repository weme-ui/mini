<script lang="ts" setup generic="D extends RadialBarChartData">
import type { RadialBarConfigInterface } from '@unovis/ts'
import type { RadialBarChartData, RadialBarChartProps } from './radial-bar-chart.props'
import { RadialBar } from '@unovis/ts'
import { VisRadialBar, VisSingleContainer, VisTooltip } from '@unovis/vue'
import { reactiveOmit } from '@vueuse/core'
import { computed, onBeforeMount } from 'vue'
import { useChartTheme } from '~/composables/use-chart-theme'
import { chartThemeToStyle } from '~/utils/chart'
import { DefaultRadialBarChartTheme } from './radial-bar-chart.props'

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<RadialBarChartProps<D>>(), {
  valueKey: 'value',
  gradient: true,
  showBackground: true,
  centralSubLabelWrap: true,
})

const delegated = reactiveOmit<Omit<RadialBarConfigInterface<D>, 'value'>>(
  props,
  (value, key) =>
    ['valueKey', 'data', 'tooltipTemplate', 'width', 'height', 'container', 'theme'].includes(
      key,
    ) || value === undefined,
)

const containerProps = computed(() => props.container ?? {})
const themeStyle = computed(() => chartThemeToStyle(props.theme))
const triggers = computed(() => ({
  [RadialBar.selectors.bar]: (d: { data: D }) => props.tooltipTemplate?.(d.data),
}))

const value = (d: D) => d[props.valueKey]
const { registerTheme } = useChartTheme()

onBeforeMount(() => {
  registerTheme(DefaultRadialBarChartTheme)
})
</script>

<template>
  <VisSingleContainer
    v-bind="{ ...$attrs, ...containerProps }"
    :data="data"
    :width="width"
    :height="height"
    :data-slot="$attrs['data-slot'] ?? 'radial-bar-chart'"
    :style="themeStyle"
  >
    <VisRadialBar v-bind="delegated" :value="value" />
    <slot />
    <VisTooltip v-if="tooltipTemplate" class-name="text-xs" :triggers="triggers" />
  </VisSingleContainer>
</template>
