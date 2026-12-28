import type {
  DialogContentEmits,
  DialogContentProps,
  DialogOverlayProps,
  DialogPortalProps,
  DialogRootEmits,
  DialogRootProps,
} from 'reka-ui'
import type { EmitsToProps } from '~/utils/props'
import type { IconName } from '../icon/icon.props'
import type { DrawerStyleProps, DrawerStyleSlots } from './drawer.style'

export interface DrawerProps extends DialogRootProps {
  side?: DrawerStyleProps['side']
  icon?: IconName
  title?: string
  description?: string
  width?: number
  height?: number
  portal?: Partial<DialogPortalProps>
  overlay?: boolean | Omit<DialogOverlayProps, 'as' | 'asChild'>
  content?: Omit<DialogContentProps, 'as' | 'asChild'> & Partial<EmitsToProps<DialogContentEmits>>
  dismissible?: boolean
  loading?: boolean
  loadingIcon?: IconName
  closable?: boolean
  closeIcon?: IconName
  asChild?: boolean
  class?: any
  ui?: Partial<DrawerStyleSlots>
}

export interface DrawerEmits extends DialogRootEmits {
  'close:prevent': [void]
}
