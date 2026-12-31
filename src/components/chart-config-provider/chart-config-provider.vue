<script lang="ts" setup>
import type { ChartConfigProviderProps } from './chart-config-provider.props'
import defu from 'defu'
import { watchEffect } from 'vue'
import { provideChartTheme } from '~/composables/use-chart-theme'
import { chartThemeToStyle } from '~/utils/chart'

const props = defineProps<ChartConfigProviderProps>()
const { themes } = provideChartTheme()

watchEffect(() => {
  if (typeof document === 'undefined') return

  const html = document.documentElement
  const style = chartThemeToStyle(defu(props.theme, themes.value))

  for (const [name, value] of Object.entries(style)) {
    if (value === undefined) continue
    html.style.setProperty(name, value)
  }
})
</script>

<template>
  <slot />
</template>
