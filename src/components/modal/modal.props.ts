import type {
  DialogContentEmits,
  DialogContentProps,
  DialogOverlayProps,
  DialogPortalProps,
  DialogRootEmits,
  DialogRootProps,
} from 'reka-ui'
import type { EmitsToProps } from 'vue'
import type { IconName } from '../icon/icon.props'
import type { ModalStyleSlots } from './modal.style'

export interface ModalProps extends DialogRootProps {
  icon?: IconName
  title?: string
  description?: string
  portal?: Partial<DialogPortalProps>
  overlay?: boolean | Omit<DialogOverlayProps, 'as' | 'asChild'>
  content?: Omit<DialogContentProps, 'as' | 'asChild'> & Partial<EmitsToProps<DialogContentEmits>>
  fullscreen?: boolean
  dismissible?: boolean
  loading?: boolean
  loadingIcon?: IconName
  closable?: boolean
  closeIcon?: IconName
  asChild?: boolean
  class?: any
  ui?: Partial<ModalStyleSlots>
}

export interface ModalEmits extends DialogRootEmits {
  'close:prevent': [void]
}
