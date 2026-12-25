import type { PrimitiveProps } from 'reka-ui'
import type { IconName } from '../icon/icon.props'
import type { CardStyleProps, CardStyleSlots } from './card.style'

export interface CardProps extends PrimitiveProps {
  orientation?: CardStyleProps['orientation']
  size?: CardStyleProps['size']
  icon?: IconName
  title?: string
  description?: string
  class?: any
  ui?: Partial<CardStyleSlots>
}
