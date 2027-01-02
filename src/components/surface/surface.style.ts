import type { VariantProps } from '~/utils/styles'
import { createVariants } from '~/utils/styles'

export const useSurfaceStyle = createVariants({
  base: 'text-default',

  variants: {
    variant: {
      default: 'bg-surface',
      soft: 'bg-surface-soft',
      outline: 'gradient-border-vertical gradient-content-(surface-bg surface-opacity)',
    },
  },

  defaultVariants: {
    variant: 'default',
  },
})

export type SurfaceStyleSlots = (typeof useSurfaceStyle)['slots']
export type SurfaceStyleProps = VariantProps<typeof useSurfaceStyle>
