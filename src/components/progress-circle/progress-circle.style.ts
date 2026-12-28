import type { VariantProps } from '~/utils/styles'
import { createVariants } from '~/utils/styles'

export const useProgressCircleStyle = createVariants({
  slots: {
    root: 'group relative flex-(inline center) gap-sm',
    view: 'group-data-[state=indeterminate]:animate-spin',
    track: 'stroke-bg-muted',
    indicator: 'transition-stroke-dashoffset duration-200 ease-out',
    value: 'font-medium',
  },

  variants: {
    color: {
      default: { indicator: 'stroke-bg-inverted' },
      accent: { indicator: 'stroke-accent' },
      neutral: { indicator: 'stroke-neutral' },
      info: { indicator: 'stroke-info' },
      success: { indicator: 'stroke-success' },
      warning: { indicator: 'stroke-warning' },
      error: { indicator: 'stroke-error' },
    },
    size: {
      sm: { view: 'size-4', value: 'text-xs' },
      md: { view: 'size-6', value: 'text-sm' },
      lg: { view: 'size-8', value: 'text-sm' },
    },
  },
})

export type ProgressCircleStyleSlots = (typeof useProgressCircleStyle)['slots']
export type ProgressCircleStyleProps = VariantProps<typeof useProgressCircleStyle>
