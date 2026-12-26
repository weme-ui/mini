import type { VariantProps } from '~/utils/styles'
import { createVariants } from '~/utils/styles'

export const usePaginationStyle = createVariants({
  slots: {
    root: 'flex-(~ y-center)',
    list: 'flex-(~ y-center 1)',
    page: 'flex-(~ center) text-default gap-xs rounded transition-colors disabled:is-disabled focus-visible:outline-accent data-[selected]:(bg-inverted text-inverted font-semibold)',
    ellipsis: 'flex-(~ center)',
    total: 'text-muted select-none',
    simple: 'flex-(~ center) text-subtle select-none',
  },

  variants: {
    variant: {
      default: {},
      outline: {
        page: 'b-(~ default) data-[selected]:b-bg-inverted hover:[&:not([data-selected])]:b-elevated',
      },
    },
    size: {
      sm: { root: 'text-xs gap-xs', list: 'gap-xs', page: 'min-w-5 h-5' },
      md: { root: 'text-xs gap-sm', list: 'gap-sm', page: 'min-w-6 h-6' },
      lg: { root: 'text-sm gap-sm', list: 'gap-sm', page: 'min-w-7 h-7' },
    },
    placement: {
      start: { list: 'justify-start' },
      center: { list: 'justify-center' },
      end: { list: 'justify-end' },
    },
  },

  defaultVariants: {
    variant: 'default',
    size: 'md',
    placement: 'center',
  },
})

export type PaginationStyleSlots = (typeof usePaginationStyle)['slots']
export type PaginationStyleProps = VariantProps<typeof usePaginationStyle>
