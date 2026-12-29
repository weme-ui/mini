import type { VariantProps } from '~/utils/styles'
import { createVariants } from '~/utils/styles'

export const useItemCardStyle = createVariants({
  slots: {
    root: 'relative flex-(~ y-center) gap-md rounded-lg px-xl py-lg text-sm',
    media: 'rounded-inherit',
    content: 'flex-(~ col 1) gap-xs',
    title: 'text-highlighted font-medium',
    description: 'text-(xs subtle) leading-none',
    action: 'z-raised',
  },

  variants: {
    variant: {
      default: { root: 'gradient-border-vertical gradient-content-item-card-bg' },
      soft: { root: 'gradient-border-vertical gradient-content-item-card-soft' },
      outline: { root: 'b-(~ default)' },
      ghost: {},
    },
  },
})

export type ItemCardStyleSlots = (typeof useItemCardStyle)['slots']
export type ItemCardStyleProps = VariantProps<typeof useItemCardStyle>
