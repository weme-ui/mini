import type {
  HoverCardRootProps,
  HoverCardTriggerProps,
  PopoverArrowProps,
  PopoverContentEmits,
  PopoverContentProps,
  PopoverPortalProps,
  PopoverRootEmits,
  PopoverRootProps,
} from 'reka-ui'
import type { EmitsToProps } from '~/utils/props'
import type { PopoverStyleSlots } from './popover.style'

export type PopoverMode = 'click' | 'hover'

export interface PopoverProps<M extends PopoverMode = PopoverMode>
  extends PopoverRootProps, Pick<HoverCardRootProps, 'openDelay' | 'closeDelay'> {
  mode?: M
  side?: PopoverContentProps['side']
  align?: PopoverContentProps['align']
  portal?: Partial<PopoverPortalProps>
  content?: Omit<PopoverContentProps, 'as' | 'asChild' | 'side' | 'align'> &
    Partial<EmitsToProps<PopoverContentEmits>>
  arrow?: boolean | Omit<PopoverArrowProps, 'as' | 'asChild'>
  reference?: HoverCardTriggerProps['reference']
  dismissible?: boolean
  asChild?: boolean
  class?: any
  ui?: Partial<PopoverStyleSlots>
}

export interface PopoverEmits extends PopoverRootEmits {
  'close:prevent': [void]
}
