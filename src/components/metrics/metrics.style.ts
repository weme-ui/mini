import { createVariants, type VariantProps } from '~/utils/styles'

export const useMetricsStyle = createVariants({
  slots: {
    root: 'flex-(~ col) gap-md px-xl py-lg rounded-lg gradient-border-vertical gradient-content-(metrics-bg metrics-opacity)',
    header: 'flex gap-sm select-none',
    icon: 'my-0.5 size-4 text-default',
    overview: 'flex-(~ 1 col) gap-0.5',
    title: 'text-(sm highlighted) font-medium',
    description: 'text-(xs muted)',
    content: 'flex items-start',
    value: 'text-2xl font-bold',
    trend: 'text-(xs subtle)',
    footer: 'text-(xs subtle)',
  },

  variants: {
    orientation: {
      horizontal: {
        content: 'justify-between',
      },
      vertical: {
        content: 'flex-col items-stretch',
        trend: 'pt-md',
      },
    },
  },
})

export type MetricsStyleSlots = (typeof useMetricsStyle)['slots']
export type MetricsStyleProps = VariantProps<typeof useMetricsStyle>
