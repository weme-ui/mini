import type { VariantProps } from '~/utils/styles'
import { createVariants } from '~/utils/styles'

export const useItemCardGroupStyle = createVariants({
  slots: {
    root: 'rounded-lg overflow-hidden',
    header: 'flex-(~ y-center) justify-between mb-xs px-lg pt-lg pb-sm',
    title: 'text-(sm default) font-semibold',
    description: 'text-(xs muted)',
    action: '',
    list: 'rounded-inherit',
    item: 'transition-colors',
    itemMedia: 'rounded-lg',
  },

  variants: {
    variant: {
      list: {
        list: 'flex-(~ col) gradient-border-vertical gradient-content-(item-card-group-bg item-card-group-opacity)',
        item: 'rounded-none not-last:(b-b b-b-item-card-group-border)',
      },
      grid: {
        list: 'grid grid-cols-2 gap-md',
        item: 'gradient-border-vertical gradient-content-(item-card-group-bg item-card-group-opacity)',
      },
    },
    clickable: { true: '' },
  },

  compoundVariants: [
    {
      variant: 'list',
      clickable: true,
      class: { item: 'hover:bg-item-card-group-hover/80 active:bg-item-card-group-hover' },
    },
    {
      variant: 'grid',
      clickable: true,
      class: { item: 'hover:gradient-content-item-card-group-hover' },
    },
  ],
})

export type ItemCardGroupStyleSlots = (typeof useItemCardGroupStyle)['slots']
export type ItemCardGroupStyleProps = VariantProps<typeof useItemCardGroupStyle>
