import type { VariantProps } from '~/utils/styles'
import { createVariants } from '~/utils/styles'

export const useEmptyStyle = createVariants({
  slots: {
    root: 'flex-(~ col center 1) size-full',
    header: 'flex-(~ col center)',
    media: '',
    title: 'text-highlighted',
    description: 'text-muted',
    content: 'text-subtle',
  },

  variants: {
    size: {
      sm: {
        root: 'text-xs py-md gap-sm',
        header: 'gap-xs',
        media: 'py-xs',
        content: 'pt-sm',
      },
      md: {
        root: 'text-sm py-lg gap-md',
        header: 'gap-xs',
        media: 'py-sm',
        description: 'text-xs',
        content: 'pt-md',
      },
      lg: {
        root: 'text-base py-xl gap-lg',
        header: 'gap-xs',
        media: 'py-sm',
        description: 'text-sm',
        content: 'pt-lg',
      },
    },
  },

  defaultVariants: {
    size: 'md',
  },
})

export type EmptyStyleSlots = (typeof useEmptyStyle)['slots']
export type EmptyStyleProps = VariantProps<typeof useEmptyStyle>
