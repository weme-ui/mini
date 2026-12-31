import type {
  AreaConfigInterface,
  ScatterConfigInterface,
  XYContainerConfigInterface,
} from '@unovis/ts'
import type { ChartComponentTheme, ChartTheme } from '~/utils/chart'

export interface AreaChartData {
  id?: string | number
  label?: string
  value: number | number[]
  [key: string]: any
}

export const DefaultAreaChartTheme = {
  'area-fill-opacity': '1',
  'area-stroke-color': 'none',
  'area-stroke-width': '0px',
} as const satisfies ChartTheme

export type AreaChartTheme = ChartComponentTheme<typeof DefaultAreaChartTheme>

export interface AreaChartProps<D extends AreaChartData> extends Omit<
  AreaConfigInterface<D>,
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
  tooltipTemplate?: (d: D) => string
  theme?: AreaChartTheme
}
