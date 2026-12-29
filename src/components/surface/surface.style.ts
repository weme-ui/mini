import type { VariantProps } from '~/utils/styles'
import { createVariants } from '~/utils/styles'

export const useSurfaceStyle = createVariants({
  base: 'text-default',

  variants: {
    variant: {
      default: 'bg-surface',
      elevated: 'bg-surface-elevated',
      muted: 'bg-surface-muted',
      inverted: 'bg-inverted',
      none: '',
    },
  },

  defaultVariants: {
    variant: 'default',
  },
})

export type SurfaceStyleSlots = (typeof useSurfaceStyle)['slots']
export type SurfaceStyleProps = VariantProps<typeof useSurfaceStyle>
