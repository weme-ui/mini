import type { HeatmapConfigInterface, SingleContainerConfigInterface } from '@unovis/ts'
import type { ChartComponentTheme, ChartTheme } from '~/utils/chart'

export interface HeatmapChartData {
  id?: string | number
  label?: string
  value: number | null
  [key: string]: any
}

export const DefaultHeatmapChartTheme = {
  'heatmap-label-color': 'var(--text-subtle)',
  'heatmap-color-1': 'var(--success-4)',
  'heatmap-color-2': 'var(--success-6)',
  'heatmap-color-3': 'var(--success-9)',
  'heatmap-color-4': 'var(--success-11)',
} as const satisfies ChartTheme

export type HeatmapChartTheme = ChartComponentTheme<typeof DefaultHeatmapChartTheme>

export interface HeatmapChartProps<D extends HeatmapChartData> extends Omit<
  HeatmapConfigInterface<D>,
  'value'
> {
  data: D[]
  valueKey?: keyof D
  width?: number | string
  height?: number | string
  container?: Omit<SingleContainerConfigInterface<D[]>, 'width' | 'height'>
  theme?: HeatmapChartTheme
  tooltipTemplate?: (d: D) => string
}
