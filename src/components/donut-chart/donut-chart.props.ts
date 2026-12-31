import type { DonutConfigInterface, SingleContainerConfigInterface } from '@unovis/ts'

export interface DonutChartData {
  id?: string | number
  label?: string
  value: number
  [key: string]: any
}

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
}
