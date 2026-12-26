import type { PrimitiveProps } from 'reka-ui'
import type { IconName } from '../icon/icon.props'
import type { LinkProps } from '../link/link.props'
import type { AlertStyleProps, AlertStyleSlots } from './alert.style'

export interface AlertProps extends PrimitiveProps {
  variant?: AlertStyleProps['variant']
  color?: AlertStyleProps['color']
  status?: 'info' | 'success' | 'warning' | 'error'
  icon?: IconName
  title?: string
  description?: string
  to?: LinkProps['to']
  target?: '_blank' | '_self' | '_parent' | '_top'
  rel?: string
  dismissible?: boolean
  closeIcon?: IconName
  externalIcon?: IconName
  class?: any
  ui?: Partial<AlertStyleSlots>
}

export interface AlertEmits {
  close: [void]
}
