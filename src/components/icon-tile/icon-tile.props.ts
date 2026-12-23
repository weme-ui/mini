import type { PrimitiveProps } from 'reka-ui'
import type { IconName } from '../icon/icon.props'
import type { IconTileStyleProps, IconTileStyleSlots } from './icon-tile.style'

export interface IconTileProps extends PrimitiveProps {
  variant?: IconTileStyleProps['variant']
  color?: IconTileStyleProps['color']
  size?: IconTileStyleProps['size']
  icon?: IconName
  class?: any
  ui?: Partial<IconTileStyleSlots>
}
