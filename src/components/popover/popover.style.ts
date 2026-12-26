import { createVariants } from '~/utils/styles'

export const usePopoverStyle = createVariants({
  slots: {
    content: [
      'gradient-border-vertical gradient-content-popover-bg rounded-lg shadow-xl z-popover pointer-events-auto focus:outline-none',
      'will-change-[height,transform,opacity] origin-$reka-popover-content-transform-origin',
    ].join(' '),
    arrow: 'fill-popover stroke-border',
  },
})

export type PopoverStyleSlots = (typeof usePopoverStyle)['slots']
