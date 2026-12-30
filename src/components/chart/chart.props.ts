import type { SingleContainerConfigInterface, XYContainerConfigInterface } from '@unovis/ts'

type ChartOwnProps<D> = {
  data: D[]
  class?: any
}

export type ChartProps<D> =
  | (XYContainerConfigInterface<D> &
      ChartOwnProps<D> & {
        type?: 'xy'
      })
  | (SingleContainerConfigInterface<D> &
      ChartOwnProps<D> & {
        type: 'single'
      })
