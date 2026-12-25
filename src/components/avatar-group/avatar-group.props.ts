import type { PrimitiveProps } from 'reka-ui'
import type { AvatarProps } from '../avatar/avatar.props'
import type { AvatarStyleProps } from '../avatar/avatar.style'
import type { IconName } from '../icon/icon.props'
import type { AvatarGroupStyleSlots } from './avatar-group.style'

export interface AvatarGroupProps extends PrimitiveProps {
  color?: AvatarStyleProps['color']
  size?: AvatarStyleProps['size']
  icon?: IconName
  crossOrigin?: AvatarProps['crossOrigin']
  referrerPolicy?: AvatarProps['referrerPolicy']
  delayMs?: AvatarProps['delayMs']
  max?: number
  class?: any
  ui?: Partial<AvatarGroupStyleSlots>
}
