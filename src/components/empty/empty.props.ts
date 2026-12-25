import type { PrimitiveProps } from 'reka-ui'
import type { IconTileProps } from '../icon-tile/icon-tile.props'
import type { IconName } from '../icon/icon.props'
import type { EmptyStyleProps, EmptyStyleSlots } from './empty.style'

export interface EmptyProps extends PrimitiveProps {
  icon?: IconName | IconTileProps
  title?: string
  description?: string
  size?: EmptyStyleProps['size']
  class?: any
  ui?: Partial<EmptyStyleSlots>
}
