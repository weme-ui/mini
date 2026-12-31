import type { GroupedBarConfigInterface, XYContainerConfigInterface } from '@unovis/ts'
import type { ChartComponentTheme, ChartTheme } from '~/utils/chart'

export interface BarChartData {
  id?: string | number
  label?: string
  value: number | number[]
  [key: string]: any
}

export const DefaultBarChartTheme = {
  'grouped-bar-fill-color': 'var(--vis-color-main)',
  'grouped-bar-stroke-color': 'none',
  'grouped-bar-stroke-width': '0px',
} as const satisfies ChartTheme

export type BarChartTheme = ChartComponentTheme<typeof DefaultBarChartTheme>

export interface BarChartProps<D extends BarChartData> extends Omit<
  GroupedBarConfigInterface<D>,
  'x' | 'y'
> {
  data: D[]
  axis?: boolean | 'x' | 'y'
  grid?: boolean | 'x' | 'y'
  xKey?: keyof D
  yKey?: keyof D
  width?: number | string
  height?: number | string
  container?: Omit<XYContainerConfigInterface<D>, 'width' | 'height'>
  tooltipTemplate?: (d: D) => string
  theme?: BarChartTheme
}
