import type { VariantProps } from '~/utils/styles'
import { createVariants } from '~/utils/styles'

export const useLinkStyle = createVariants({
  base: '',

  variants: {
    variant: {
      default: '',
      underline: 'decoration-1 underline-offset-4 hover:underline',
    },
    color: {
      default: '',
      accent: '',
      neutral: '',
      info: '',
      success: '',
      warning: '',
      error: '',
      inverted: '',
    },
    unstyled: {
      true: '',
      false: 'flex-(inline y-center) transition-colors duration-200 ease-in-out',
    },
  },

  compoundVariants: [
    { color: 'default', unstyled: false, class: 'text-default hover:text-highlighted' },
    { color: 'accent', unstyled: false, class: 'anchor-accent' },
    { color: 'neutral', unstyled: false, class: 'anchor-neutral' },
    { color: 'info', unstyled: false, class: 'anchor-info' },
    { color: 'success', unstyled: false, class: 'anchor-success' },
    { color: 'warning', unstyled: false, class: 'anchor-warning' },
    { color: 'error', unstyled: false, class: 'anchor-error' },
    { color: 'inverted', unstyled: false, class: 'text-inverted hover:text-inverted/80' },
  ],

  defaultVariants: {
    variant: 'default',
    color: 'default',
    unstyled: false,
  },
})

export type LinkStyleSlots = (typeof useLinkStyle)['slots']
export type LinkStyleProps = VariantProps<typeof useLinkStyle>
