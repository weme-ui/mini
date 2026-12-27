import type {
  AlertDialogProps as AlertDialogRootProps,
  AlertDialogEmits as AlertDialogRootEmits,
  AlertDialogOverlayProps,
  AlertDialogPortalProps,
  AlertDialogContentProps,
  AlertDialogContentEmits,
} from 'reka-ui'
import type { EmitsToProps } from '~/utils/props'
import type { IconName } from '../icon/icon.props'
import type { AlertDialogStyleProps, AlertDialogStyleSlots } from './alert-dialog.style'

export interface AlertDialogProps extends AlertDialogRootProps {
  status?: 'info' | 'success' | 'warning' | 'error'
  icon?: IconName
  title?: string
  description?: string
  actionIcon?: IconName
  actionText?: string
  cancelIcon?: IconName
  cancelText?: string
  variant?: AlertDialogStyleProps['variant']
  portal?: Partial<AlertDialogPortalProps>
  overlay?: boolean | Omit<AlertDialogOverlayProps, 'as' | 'asChild'>
  content?: Omit<AlertDialogContentProps, 'as' | 'asChild'> &
    Partial<EmitsToProps<AlertDialogContentEmits>>
  dismissible?: boolean
  asChild?: boolean
  class?: any
  ui?: Partial<AlertDialogStyleSlots>
}

export interface AlertDialogEmits extends AlertDialogRootEmits {
  confirm: [void]
  'close:prevent': [void]
}
