import type { VariantProps } from '~/utils/styles'
import { createVariants } from '~/utils/styles'

export const useKbdStyle = createVariants({
  base: 'flex-(inline center) text-(subtle nowrap center) font-(medium sans) rounded leading-none tracking-wide select-none',

  variants: {
    variant: {
      soft: 'bg-muted',
      plain: '',
    },
    size: {
      sm: 'text-2.5 min-w-5 h-5',
      md: 'text-2.75 min-w-6 h-6',
      lg: 'text-3 min-w-7 h-7',
    },
  },

  defaultVariants: {
    variant: 'soft',
    size: 'md',
  },
})

export type KbdStyleProps = VariantProps<typeof useKbdStyle>
