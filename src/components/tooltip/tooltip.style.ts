import type { VariantProps } from '~/utils/styles'
import { createVariants } from '~/utils/styles'

export const useTooltipStyle = createVariants({
  slots: {
    base: 'focus-visible:outline-accent',
    icon: 'size-4',
    content: [
      'flex-(~ center) gap-xs px-md py-sm bg-tooltip/85 text-(xs tooltip) font-medium rounded pointer-events-auto select-none z-toast backdrop-blur-xl',
      'origin-$reka-tooltip-content-transform-origin data-[state=delayed-open]:animate-pop-in data-[state=closed]:animate-pop-out',
    ].join(' '),
    arrow: 'fill-tooltip/85 backdrop-blur-xl',
  },

  variants: {
    loading: {
      true: { icon: 'animate-spin' },
    },
  },
})

export type TooltipStyleSlots = (typeof useTooltipStyle)['slots']
export type TooltipStyleProps = VariantProps<typeof useTooltipStyle>
