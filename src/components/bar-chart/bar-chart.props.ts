import type { GroupedBarConfigInterface, XYContainerConfigInterface } from '@unovis/ts'

export interface BarChartData {
  id?: string | number
  label?: string
  value: number | number[]
  [key: string]: any
}

export interface BarChartProps<D extends BarChartData> extends XYContainerConfigInterface<D> {
  data: D[]
  axis?: boolean | 'x' | 'y'
  grid?: boolean | 'x' | 'y'
  xKey?: keyof D
  yKey?: keyof D
  config?: Partial<GroupedBarConfigInterface<D>>
  crosshairTemplate?: (d: D) => string
}
