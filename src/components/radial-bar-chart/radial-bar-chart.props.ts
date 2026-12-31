import type { RadialBarConfigInterface, SingleContainerConfigInterface } from '@unovis/ts'
import type { ChartComponentTheme, ChartTheme } from '~/utils/chart'

export interface RadialBarChartData {
  id?: string | number
  label?: string
  value: number | null
  [key: string]: any
}

export const DefaultRadialBarChartTheme = {
  'radial-bar-background-color': 'var(--bg-muted)',
  'radial-bar-central-label-text-color': 'var(--text-highlighted)',
  'radial-bar-central-sub-label-text-color': 'var(--text-subtle)',
} as const satisfies ChartTheme

export type RadialBarChartTheme = ChartComponentTheme<typeof DefaultRadialBarChartTheme>

export interface RadialBarChartProps<D extends RadialBarChartData> extends Omit<
  RadialBarConfigInterface<D>,
  'value'
> {
  data: D[]
  valueKey?: keyof D
  tooltipTemplate?: (d: D) => string
  width?: number | string
  height?: number | string
  container?: Omit<SingleContainerConfigInterface<D[]>, 'width' | 'height'>
  theme?: RadialBarChartTheme
}
