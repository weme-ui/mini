import type {
  LineConfigInterface,
  ScatterConfigInterface,
  XYContainerConfigInterface,
} from '@unovis/ts'

export interface LineChartData {
  id?: string | number
  label?: string
  value: number | number[]
  [key: string]: any
}

export interface LineChartProps<D extends LineChartData> extends XYContainerConfigInterface<D> {
  data: D[]
  axis?: boolean | 'x' | 'y'
  grid?: boolean | 'x' | 'y'
  xKey?: keyof D
  yKey?: keyof D
  config?: Partial<LineConfigInterface<D>>
  scatter?: boolean | ScatterConfigInterface<D>
  crosshairTemplate?: (d: D) => string
}
