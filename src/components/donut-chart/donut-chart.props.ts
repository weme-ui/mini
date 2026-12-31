import type { DonutConfigInterface, SingleContainerConfigInterface } from '@unovis/ts'
import type { ChartComponentTheme, ChartTheme } from '~/utils/chart'

export interface DonutChartData {
  id?: string | number
  label?: string
  value: number
  [key: string]: any
}

export const DefaultDonutChartTheme = {
  'donut-background-color': 'var(--bg-muted)',
  'donut-central-label-text-color': 'var(--text-highlighted)',
  'donut-central-sub-label-text-color': 'var(--text-subtle)',
} as const satisfies ChartTheme

export type DonutChartTheme = ChartComponentTheme<typeof DefaultDonutChartTheme>

export interface DonutChartProps<D extends DonutChartData> extends Omit<
  DonutConfigInterface<D>,
  'value'
> {
  data: D[]
  valueKey?: keyof D
  tooltipTemplate?: (d: D) => string
  width?: number | string
  height?: number | string
  container?: Omit<SingleContainerConfigInterface<D[]>, 'width' | 'height'>
  theme?: DonutChartTheme
}
