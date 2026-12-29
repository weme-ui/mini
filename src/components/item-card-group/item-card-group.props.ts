import type { PrimitiveProps } from 'reka-ui'
import type { ItemCardGroupStyleProps, ItemCardGroupStyleSlots } from './item-card-group.style'

export interface ItemCardGroupProps extends PrimitiveProps {
  variant?: ItemCardGroupStyleProps['variant']
  title?: string
  description?: string
  class?: any
  ui?: Partial<ItemCardGroupStyleSlots>
}
