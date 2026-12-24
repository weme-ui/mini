import type { VariantProps } from '~/utils/styles'
import { createVariants } from '~/utils/styles'

export const useLinkStyle = createVariants({
  base: 'flex-(inline y-center) transition-colors duration-200 ease-in-out',

  variants: {
    variant: {
      default: '',
      underline: 'decoration-1 underline-offset-4 hover:underline',
    },
    color: {
      default: 'text-default hover:text-highlighted',
      accent: 'anchor-accent',
      neutral: 'anchor-neutral',
      info: 'anchor-info',
      success: 'anchor-success',
      warning: 'anchor-warning',
      error: 'anchor-error',
      inverse: 'text-inverted hover:text-inverted/80',
    },
  },

  defaultVariants: {
    variant: 'default',
    color: 'default',
  },
})

export type LinkStyleSlots = (typeof useLinkStyle)['slots']
export type LinkStyleProps = VariantProps<typeof useLinkStyle>
