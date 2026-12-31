import type {
  AreaConfigInterface,
  ScatterConfigInterface,
  XYContainerConfigInterface,
} from '@unovis/ts'

export interface AreaChartData {
  id?: string | number
  label?: string
  value: number | number[]
  [key: string]: any
}

export interface AreaChartProps<D extends AreaChartData> extends XYContainerConfigInterface<D> {
  data: D[]
  axis?: boolean | 'x' | 'y'
  grid?: boolean | 'x' | 'y'
  xKey?: keyof D
  yKey?: keyof D
  config?: Partial<AreaConfigInterface<D>>
  scatter?: boolean | ScatterConfigInterface<D>
  crosshairTemplate?: (d: D) => string
}
