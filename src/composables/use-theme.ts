import type { ThemeRadius, ThemeScaling } from '@weme-ui/utilities'
import type { ComputedRef } from 'vue'
import { useLocalStorage } from '@vueuse/core'
import { isRawColor } from '@weme-ui/utilities'
import { computed } from 'vue'

export type ThemeValue = 'default' | string
export type ThemeModeValue = 'auto' | 'light' | 'dark'
export type ThemeRadiusValue = 'default' | ThemeRadius
export type ThemeScalingValue = 'default' | ThemeScaling
export type ThemeAccentValue = 'default' | (string & {})
export type ThemeNeutralValue = 'default' | (string & {})

export interface ThemeContext {
  theme: ThemeValue
  mode: ThemeModeValue
  radius: ThemeRadiusValue
  scaling: ThemeScalingValue
  accent: ThemeAccentValue
  neutral: ThemeNeutralValue
}

interface UseThemeReturn {
  theme: Readonly<ComputedRef<ThemeValue>>
  mode: Readonly<ComputedRef<ThemeModeValue>>
  radius: Readonly<ComputedRef<ThemeRadiusValue>>
  scaling: Readonly<ComputedRef<ThemeScalingValue>>
  accent: Readonly<ComputedRef<ThemeAccentValue>>
  neutral: Readonly<ComputedRef<ThemeNeutralValue>>

  setTheme: (value: ThemeValue) => void
  setRadius: (value: ThemeRadiusValue) => void
  setScaling: (value: ThemeScalingValue) => void
  setAccent: (value: ThemeAccentValue) => void
  setNeutral: (value: ThemeNeutralValue) => void
  setMode: (value: ThemeModeValue) => void

  getThemeColor: (color: string) => string | undefined
}

const DEFAULT_CONTEXT: ThemeContext = {
  theme: 'default',
  mode: 'auto',
  radius: 'md',
  scaling: '100%',
  accent: 'puerto',
  neutral: 'iron',
}

export function useTheme(): UseThemeReturn {
  const context = useLocalStorage<ThemeContext>('weme-theme-preferences', { ...DEFAULT_CONTEXT })

  const theme = computed(() => context.value.theme)
  const mode = computed(() => context.value.mode)
  const radius = computed(() => context.value.radius)
  const scaling = computed(() => context.value.scaling)
  const accent = computed(() => context.value.accent)
  const neutral = computed(() => context.value.neutral)

  function setTheme(value: ThemeValue) {
    if (context.value.theme !== value) {
      context.value.theme = value
    }
  }

  function setMode(value: ThemeModeValue) {
    if (context.value.mode !== value) {
      context.value.mode = value
    }
  }

  function setRadius(value: ThemeRadiusValue) {
    if (context.value.radius !== value) {
      context.value.radius = value
    }
  }

  function setScaling(value: ThemeScalingValue) {
    if (context.value.scaling !== value) {
      context.value.scaling = value
    }
  }

  function setAccent(value: ThemeAccentValue) {
    if (context.value.accent !== value) {
      context.value.accent = value
    }
  }

  function setNeutral(value: ThemeNeutralValue) {
    if (context.value.neutral !== value) {
      context.value.neutral = value
    }
  }

  const getThemeColor = (color: string) => {
    if (color === 'default') {
      return undefined
    }

    return isRawColor(color) ? color : `var(--${color}-9)`
  }

  return {
    theme,
    mode,
    radius,
    scaling,
    accent,
    neutral,
    setTheme,
    setMode,
    setRadius,
    setScaling,
    setAccent,
    setNeutral,
    getThemeColor,
  }
}
