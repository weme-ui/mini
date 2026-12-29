import type { PrimitiveProps } from 'reka-ui'
import type { IconTileProps } from '../icon-tile/icon-tile.props'
import type { LinkProps } from '../link/link.props'
import type { ItemCardStyleProps, ItemCardStyleSlots } from './item-card.style'

export interface ItemCardProps extends PrimitiveProps {
  variant?: ItemCardStyleProps['variant']
  icon?: string | IconTileProps
  title?: string
  description?: string
  to?: LinkProps['to']
  target?: '_blank' | '_self' | '_parent' | '_top'
  rel?: string
  clickable?: boolean
  class?: any
  ui?: Partial<ItemCardStyleSlots>
}
