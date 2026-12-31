<script lang="ts" setup>
import type { ThemeProviderProps } from './theme-provider.props'
import { watch, watchEffect } from 'vue'
import { useTheme } from '~/composables/use-theme'

defineOptions({
  inheritAttrs: false,
})

const props = defineProps<ThemeProviderProps>()
const theme = useTheme()

watch(
  () => ({ ...props }),
  (updated, previous) => {
    if (updated.theme !== previous?.theme) theme.setTheme(updated.theme ?? 'default')
    if (updated.mode !== previous?.mode) theme.setMode(updated.mode ?? 'auto')
    if (updated.radius !== previous?.radius) theme.setRadius(updated.radius ?? 'default')
    if (updated.scaling !== previous?.scaling) theme.setScaling(updated.scaling ?? 'default')
    if (updated.accent !== previous?.accent) theme.setAccent(updated.accent ?? 'default')
    if (updated.neutral !== previous?.neutral) theme.setNeutral(updated.neutral ?? 'default')
  },
  { deep: true, immediate: true },
)

watchEffect(() => {
  if (typeof document === 'undefined') return

  const html = document.documentElement

  if (theme.mode.value === 'auto') {
    html.classList.toggle('dark', window.matchMedia('(prefers-color-scheme: dark)').matches)
  } else {
    html.classList.toggle('dark', theme.mode.value === 'dark')
  }

  html.setAttribute('data-theme', theme.theme.value)
  html.setAttribute('data-radius', theme.radius.value)
  html.setAttribute('data-scaling', theme.scaling.value)

  if (theme.accent.value && theme.accent.value !== 'default') {
    for (let i = 1; i <= 12; i++) {
      html.style.setProperty(`--custom-accent-${i}`, `var(--${theme.accent.value}-${i})`)
    }
  }

  if (theme.neutral.value && theme.neutral.value !== 'default') {
    for (let i = 1; i <= 12; i++) {
      html.style.setProperty(`--custom-neutral-${i}`, `var(--${theme.neutral.value}-${i})`)
    }
  }
})
</script>

<template>
  <slot />
</template>
