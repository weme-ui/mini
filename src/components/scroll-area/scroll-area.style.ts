import type { VariantProps } from '~/utils/styles'
import { createVariants } from '~/utils/styles'

export const useScrollAreaStyle = createVariants({
  slots: {
    root: 'isolate',
    viewport: 'size-full rounded-inherit outline-none',
    scrollbar:
      'flex bg-scrollbar rounded-full animate-ease-in-out data-[state=hidden]:(animate-fade-out animate-duration-100) data-[state=visible]:(animate-fade-in animate-duration-150)',
    thumb:
      'relative bg-scrollbar-thumb rounded-inherit transition-colors hover:bg-scrollbar-thumb-hover',
  },

  variants: {
    orientation: {
      horizontal: {
        scrollbar: 'h-scrollbar',
      },
      vertical: {
        scrollbar: 'flex-col w-scrollbar',
      },
    },
  },
})

export type ScrollAreaStyleSlots = (typeof useScrollAreaStyle)['slots']
export type ScrollAreaStyleProps = VariantProps<typeof useScrollAreaStyle>
