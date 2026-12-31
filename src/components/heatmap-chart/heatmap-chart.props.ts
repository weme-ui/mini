import type { HeatmapConfigInterface, SingleContainerConfigInterface } from '@unovis/ts'

export interface HeatmapChartData {
  id?: string | number
  label?: string
  value: number | null
  [key: string]: any
}

export interface HeatmapChartProps<D extends HeatmapChartData> extends Omit<
  HeatmapConfigInterface<D>,
  'value'
> {
  data: D[]
  valueKey?: keyof D
  tooltipTemplate?: (d: D) => string
  width?: number | string
  height?: number | string
  container?: Omit<SingleContainerConfigInterface<D[]>, 'width' | 'height'>
}
