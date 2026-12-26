import type {
  TooltipArrowProps,
  TooltipContentEmits,
  TooltipContentProps,
  TooltipPortalProps,
  TooltipRootEmits,
  TooltipRootProps,
  TooltipTriggerProps,
} from 'reka-ui'
import type { EmitsToProps } from '~/utils/props'
import type { IconName } from '../icon/icon.props'
import type { TooltipStyleSlots } from './tooltip.style'

export type TooltipSide =
  | 'top'
  | 'right'
  | 'bottom'
  | 'left'
  | 'top-left'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-right'

export interface TooltipProps extends TooltipRootProps {
  side?: TooltipSide
  icon?: IconName
  content?: string
  contentProps?: Omit<TooltipContentProps, 'as' | 'asChild'> &
    Partial<EmitsToProps<TooltipContentEmits>>
  portal?: Partial<TooltipPortalProps>
  arrow?: boolean | Omit<TooltipArrowProps, 'as' | 'asChild'>
  loading?: boolean
  loadingIcon?: IconName
  reference?: TooltipTriggerProps['reference']
  asChild?: boolean
  class?: any
  ui?: Partial<TooltipStyleSlots>
}

export interface TooltipEmits extends TooltipRootEmits {}
