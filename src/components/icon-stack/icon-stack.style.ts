import type { VariantProps } from '~/utils/styles'
import { createVariants } from '~/utils/styles'

export const useIconStackStyle = createVariants({
  slots: {
    root: 'relative **:data-[slot=icon-stack-layer]:fill-bg',
    layer: 'size-full overflow-visible',
    ellipse: 'blur-xs',
    wrapper:
      'flex-(~ center) pointer-events-none skew-y--26 scale-x-90 left-$content-x top-$content-y absolute -translate-x-1/2 -translate-y-1/2',
    icon: '',
  },

  variants: {
    color: {
      default: { root: 'text-default' },
      accent: { root: 'text-accent' },
      neutral: { root: 'text-neutral' },
      info: { root: 'text-info' },
      success: { root: 'text-success' },
      warning: { root: 'text-warning' },
      error: { root: 'text-error' },
    },
    size: {
      xs: { root: 'w-11 h-12', icon: 'size-3' },
      sm: { root: 'w-14 h-16', icon: 'size-3.5' },
      md: { root: 'w-18 h-20', icon: 'size-4' },
      lg: { root: 'w-24 h-28', icon: 'size-6' },
    },
  },

  defaultVariants: {
    color: 'default',
    size: 'md',
  },
})

export type IconStackStyleSlots = (typeof useIconStackStyle)['slots']
export type IconStackStyleProps = VariantProps<typeof useIconStackStyle>
