<script lang="ts" setup>
import type { ChartConfigProviderProps, ChartConfigTheme } from './chart-config-provider.props'
import { toRef } from '@vueuse/core'
import defu from 'defu'
import { watchEffect } from 'vue'

const props = defineProps<ChartConfigProviderProps>()

const theme = toRef(
  () =>
    defu(props.theme, {
      // font
      'font-family': 'var(--font-sans)',

      // colors
      color0: 'var(--accent-9)',
      color1: 'var(--info-9)',
      color2: 'var(--success-9)',
      color3: 'var(--warning-9)',
      color4: 'var(--error-9)',
      color5: 'var(--neutral-9)',

      // axis
      'axis-tick-color': 'var(--neutral-4)',
      'axis-tick-label-color': 'var(--text-muted)',
      'axis-grid-color': 'var(--neutral-3)',
    }) as ChartConfigTheme,
)

watchEffect(() => {
  if (typeof document === 'undefined') return

  const html = document.documentElement
  for (const key of Object.keys(theme.value)) {
    const value = theme.value[key]
    if (value === undefined) continue
    html.style.setProperty(`--vis-${key}`, value)
  }
})
</script>

<template>
  <slot />
</template>
