import type {
  AvatarFallbackProps,
  AvatarImageEmits,
  AvatarImageProps,
  AvatarRootProps,
} from 'reka-ui'
import type { IconName } from '../icon/icon.props'
import type { AvatarStyleProps, AvatarStyleSlots } from './avatar.style'

export interface AvatarProps extends AvatarRootProps {
  color?: AvatarStyleProps['color']
  size?: AvatarStyleProps['size']
  src?: AvatarImageProps['src']
  alt?: string
  icon?: IconName
  crossOrigin?: AvatarImageProps['crossOrigin']
  referrerPolicy?: AvatarImageProps['referrerPolicy']
  delayMs?: AvatarFallbackProps['delayMs']
  class?: any
  ui?: Partial<AvatarStyleSlots>
}

export interface AvatarEmits extends AvatarImageEmits {}
