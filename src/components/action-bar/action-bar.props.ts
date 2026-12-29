import type { PrimitiveProps } from 'reka-ui'
import type { IconName } from '../icon/icon.props'
import type { ActionBarStyleSlots } from './action-bar.style'

export interface ActionBarProps extends PrimitiveProps {
  open?: boolean
  safeArea?: boolean
  closeOnEscape?: boolean
  portal?: string | HTMLElement
  disabled?: boolean
  defer?: boolean
  forceMount?: boolean
  closeIcon?: IconName
  class?: any
  ui?: Partial<ActionBarStyleSlots>
}

export interface ActionBarEmits {
  'update:open': [open: boolean]
  close: [void]
}
