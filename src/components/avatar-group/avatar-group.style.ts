import type { VariantProps } from '~/utils/styles'
import { createVariants } from '~/utils/styles'

export const useAvatarGroupStyle = createVariants({
  slots: {
    root: 'flex flex-row-reverse justify-end',
    avatar: 'relative ring-bg first:me-0',
  },

  variants: {
    size: {
      xs: { avatar: '-me-1.65' },
      sm: { avatar: '-me-2' },
      md: { avatar: '-me-3' },
      lg: { avatar: '-me-3.75' },
      xl: { avatar: '-me-5.75' },
      '2xl': { avatar: '-me-6.75' },
      '3xl': { avatar: '-me-7.75' },
      '4xl': { avatar: '-me-11' },
    },
  },

  compoundVariants: [
    { size: ['xs', 'sm', 'md'], class: { avatar: 'ring-1' } },
    { size: ['lg', 'xl'], class: { avatar: 'ring-1.5' } },
    { size: ['2xl', '3xl', '4xl'], class: { avatar: 'ring-2' } },
  ],

  defaultVariants: {
    size: 'md',
  },
})

export type AvatarGroupStyleSlots = (typeof useAvatarGroupStyle)['slots']
export type AvatarGroupStyleProps = VariantProps<typeof useAvatarGroupStyle>
