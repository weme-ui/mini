import type { PrimitiveProps } from 'reka-ui'
import type { IconName } from '../icon/icon.props'
import type { MetricsStyleProps, MetricsStyleSlots } from './metrics.style'

export interface MetricsProps extends PrimitiveProps {
  orientation?: MetricsStyleProps['orientation']
  icon?: IconName
  title?: string
  description?: string
  value?: number | string
  format?: Intl.NumberFormatOptions
  class?: any
  ui?: Partial<MetricsStyleSlots>
}
