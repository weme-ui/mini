import type { PrimitiveProps } from 'reka-ui'
import type { IconName } from '../icon/icon.props'
import type { IconStackStyleProps, IconStackStyleSlots } from './icon-stack.style'

export interface IconStackProps extends PrimitiveProps {
  icon?: IconName
  color?: IconStackStyleProps['color']
  size?: IconStackStyleProps['size']
  contentX?: string
  contentY?: string
  class?: any
  ui?: Partial<IconStackStyleSlots>
}
