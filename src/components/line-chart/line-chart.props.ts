import type {
  LineConfigInterface,
  ScatterConfigInterface,
  XYContainerConfigInterface,
} from '@unovis/ts'
import type { ChartComponentTheme, ChartTheme } from '~/utils/chart'

export interface LineChartData {
  id?: string | number
  label?: string
  value: number | number[]
  [key: string]: any
}

export const DefaultLineChartTheme = {
  'line-cursor': 'default',
  'line-stroke-dasharray': 'none',
} as const satisfies ChartTheme

export type LineChartTheme = ChartComponentTheme<typeof DefaultLineChartTheme>

export interface LineChartProps<D extends LineChartData> extends Omit<
  LineConfigInterface<D>,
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
  scatter?: boolean | ScatterConfigInterface<D>
  theme?: LineChartTheme
  tooltipTemplate?: (d: D) => string
}
