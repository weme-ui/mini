import type { GroupedBarConfigInterface, XYContainerConfigInterface } from '@unovis/ts'

export interface BarChartData {
  id?: string | number
  label?: string
  value: number | number[]
  [key: string]: any
}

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
  crosshairTemplate?: (d: D) => string
}
