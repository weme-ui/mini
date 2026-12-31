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
  crosshairTemplate?: (d: D) => string
}
