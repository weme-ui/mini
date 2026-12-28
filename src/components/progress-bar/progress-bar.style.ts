import type { VariantProps } from '~/utils/styles'
import { createVariants } from '~/utils/styles'

export const useProgressBarStyle = createVariants({
  slots: {
    root: 'flex-(~ col) gap-1.5',
    header: 'flex-(~ y-center) text-highlighted leading-none',
    label: 'flex-1 font-medium text-(left nowrap)',
    value: 'font-semibold',
    track: 'relative rounded-full bg-muted overflow-hidden',
    indicator:
      'rounded-inherit h-full transition-[transform,colors] duration-300 ease-out data-[state=indeterminate]:animate-progress-bar',
    help: 'text-muted',
  },

  variants: {
    color: {
      default: { indicator: 'bg-inverted' },
      accent: { indicator: 'bg-accent' },
      neutral: { indicator: 'bg-neutral' },
      info: { indicator: 'bg-info' },
      success: { indicator: 'bg-success' },
      warning: { indicator: 'bg-warning' },
      error: { indicator: 'bg-error' },
    },
    size: {
      sm: { root: 'text-xs', track: 'h-0.75' },
      md: { root: 'text-xs', label: 'text-sm', track: 'h-1.5' },
      lg: { root: 'text-sm', label: 'text-base', track: 'h-2' },
    },
  },
})

export type ProgressBarStyleSlots = (typeof useProgressBarStyle)['slots']
export type ProgressBarStyleProps = VariantProps<typeof useProgressBarStyle>
