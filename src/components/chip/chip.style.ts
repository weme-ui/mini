import type { VariantProps } from '~/utils/styles'
import { createVariants } from '~/utils/styles'

export const useChipStyle = createVariants({
  slots: {
    root: 'flex-(inline y-center)',
    wrapper: 'pointer-events-none',
    indicator: 'rounded-full block ring-(~ bg)',
    label: 'ml-sm font-medium leading-none text-nowrap whitespace-nowrap select-none',
  },

  variants: {
    variant: {
      default: { wrapper: 'before:bg-inverted/60', indicator: 'bg-inverted' },
      accent: { wrapper: 'before:bg-accent/60', indicator: 'bg-accent' },
      neutral: { wrapper: 'before:bg-neutral/60', indicator: 'bg-neutral' },
      info: { wrapper: 'before:bg-info/60', indicator: 'bg-info' },
      success: { wrapper: 'before:bg-success/60', indicator: 'bg-success' },
      warning: { wrapper: 'before:bg-warning/60', indicator: 'bg-warning' },
      error: { wrapper: 'before:bg-error/60', indicator: 'bg-error' },
    },
    size: {
      sm: { indicator: 'size-1.5', label: 'text-xs' },
      md: { indicator: 'size-2', label: 'text-sm' },
      lg: { indicator: 'size-2.5', label: 'text-sm' },
    },
    animate: {
      true: {
        wrapper: 'relative before:(absolute block content-empty inset-0 rounded-full animate-ping)',
      },
    },
  },

  defaultVariants: {
    variant: 'default',
    size: 'md',
  },
})

export type ChipStyleSlots = (typeof useChipStyle)['slots']
export type ChipStyleProps = VariantProps<typeof useChipStyle>
