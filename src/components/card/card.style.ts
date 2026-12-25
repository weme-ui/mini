import type { VariantProps } from '~/utils/styles'
import { createVariants } from '~/utils/styles'

export const useCardStyle = createVariants({
  slots: {
    root: 'flex text-default bg-card rounded-md',
    wrapper: 'flex-(~ col)',
    header: 'flex items-start',
    icon: 'text-subtle',
    headerContent: 'flex-(~ 1 col)',
    title: 'text-highlighted font-medium',
    description: 'text-muted',
    actions: '',
    content: 'flex-1',
    footer: 'flex-(~ y-center)',
  },

  variants: {
    orientation: {
      horizontal: { root: 'flex-row' },
      vertical: { root: 'flex-col' },
    },
    size: {
      sm: {
        header: 'px-md pt-md gap-sm',
        icon: 'size-3.5',
        title: 'text-xs',
        description: 'text-xs',
        content: 'p-md text-xs',
        footer: 'px-md pb-md gap-sm text-xs',
      },
      md: {
        header: 'px-lg pt-md gap-sm',
        icon: 'size-4 my-0.5',
        title: 'text-sm',
        description: 'text-xs',
        content: 'p-lg text-sm',
        footer: 'px-lg pb-md gap-sm text-xs',
      },
      lg: {
        header: 'px-xl pt-lg gap-sm',
        icon: 'size-4 my-0.5',
        title: 'text-base',
        description: 'text-xs',
        content: 'p-xl text-base',
        footer: 'px-xl pb-lg gap-sm text-sm',
      },
    },
  },

  defaultVariants: {
    orientation: 'vertical',
    size: 'md',
  },
})

export type CardStyleSlots = (typeof useCardStyle)['slots']
export type CardStyleProps = VariantProps<typeof useCardStyle>
