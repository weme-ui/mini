import type { VariantProps } from '~/utils/styles'
import { createVariants } from '~/utils/styles'

export const useBreadcrumbStyle = createVariants({
  slots: {
    root: 'text-subtle',
    list: 'list-none',
    item: '',
    icon: 'size-4',
    separator: 'text-muted',
  },

  variants: {
    type: {
      label: { item: '[&>[data-slot=breadcrumb-item]]:(flex flex-y-center gap-sm)' },
      link: { item: '[&>[data-slot=breadcrumb-item]]:gap-sm' },
    },
    active: {
      true: {
        item: '[&>[data-slot=breadcrumb-item]]:(text-highlighted font-medium)',
        icon: 'text-highlighted',
      },
      false: {
        icon: 'text-muted',
      },
    },
  },

  compoundSlots: [{ slots: ['root', 'list', 'item'], class: 'flex-(~ y-center) gap-md' }],

  defaultVariants: {
    type: 'label',
  },
})

export type BreadcrumbStyleSlots = (typeof useBreadcrumbStyle)['slots']
export type BreadcrumbStyleProps = VariantProps<typeof useBreadcrumbStyle>
