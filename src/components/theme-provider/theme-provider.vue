<script lang="ts" setup>
import type { ThemeProviderProps } from './theme-provider.props'
import { watch, watchEffect } from 'vue'
import { useTheme } from '~/composables/use-theme'

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<ThemeProviderProps>(), {
  theme: 'mini',
})

const theme = useTheme()

watch(
  () => ({ ...props }),
  (updated, val) => {
    if (updated.theme !== val.theme) theme.setTheme(updated.theme)
    if (updated.mode !== val.mode) theme.setMode(updated.mode ?? 'auto')
    if (updated.radius !== val.radius) theme.setRadius(updated.radius ?? 'default')
    if (updated.scaling !== val.scaling) theme.setScaling(updated.scaling ?? 'default')
    if (updated.accent !== val.accent) theme.setAccent(updated.accent ?? 'default')
    if (updated.neutral !== val.neutral) theme.setNeutral(updated.neutral ?? 'default')
  },
  { deep: true },
)

const html = document.documentElement

watchEffect(() => {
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
