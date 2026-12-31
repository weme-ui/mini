import type { ComputedRef, InjectionKey } from 'vue'
import type { ChartTheme } from '~/utils/chart'
import { computed, inject, provide, reactive } from 'vue'
import { DefaultChartTheme } from '~/utils/chart'

interface UseChartThemeReturn {
  themes: ComputedRef<ChartTheme>
  registerTheme: (theme: ChartTheme) => void
}

const chartThemeInjectionKey: InjectionKey<UseChartThemeReturn> = Symbol('chart-theme')

function createChartThemeContext(): UseChartThemeReturn {
  const registered = reactive<ChartTheme>({ ...DefaultChartTheme })
  const themes = computed(() => registered)

  function registerTheme(theme: ChartTheme) {
    for (const [key, value] of Object.entries(theme)) {
      if (value === undefined || registered[key] === value) continue
      registered[key] = value
    }
  }

  return {
    themes,
    registerTheme,
  }
}

const fallbackChartTheme: UseChartThemeReturn = {
  themes: computed(() => DefaultChartTheme),
  registerTheme() {},
}

export function provideChartTheme(): UseChartThemeReturn {
  const context = createChartThemeContext()
  provide(chartThemeInjectionKey, context)
  return context
}

export function useChartTheme(): UseChartThemeReturn {
  return inject(chartThemeInjectionKey, fallbackChartTheme)
}
