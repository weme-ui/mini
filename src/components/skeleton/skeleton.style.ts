import type { VariantProps } from '~/utils/styles'
import { createVariants } from '~/utils/styles'

export const useSkeletonStyle = createVariants({
  base: 'relative bg-elevated animate-pulse will-change-transform',

  variants: {
    variant: {
      text: 'rounded-full h-3',
      rect: 'rounded',
      circle: 'rounded-full',
    },
  },
})

export type SkeletonStyleProps = VariantProps<typeof useSkeletonStyle>
