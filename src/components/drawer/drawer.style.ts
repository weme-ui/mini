import type { VariantProps } from '~/utils/styles'
import { createVariants } from '~/utils/styles'

export const useDrawerStyle = createVariants({
  slots: {
    base: 'flex-(~ col) bg-drawer rounded-lg focus-visible:outline-none select-none overflow-hidden fixed z-modal',
    container: 'flex-(~ col) flex-1 bg-drawer-content rounded-inherit b-b b-b-drawer-border',
    header: 'flex items-start gap-sm px-xl pt-md',
    icon: 'size-4 my-1 text-subtle',
    wrapper: 'flex-(~ 1 col)',
    title: 'text-(base highlighted) font-semibold',
    description: 'text-(xs subtle) leading-normal',
    content: 'flex-1 gap-sm p-xl py-md text-sm rounded-inherit',
    footer: 'flex gap-sm p-md justify-end',
    close: 'absolute top-3 right-3 p-0.75 rounded-lg transition-colors hover:bg-current/10',
    closeIcon: 'size-4',
    overlay: '',
  },

  variants: {
    side: {
      top: { base: 'inset-x-0 rounded-t-none min-h-$drawer-height b-b b-b-drawer-border' },
      right: { base: 'inset-y-0 rounded-r-none min-w-$drawer-width b-l b-l-drawer-border' },
      bottom: {
        base: 'inset-x-0 rounded-b-none min-h-$drawer-height b-t b-t-drawer-border',
      },
      left: { base: 'inset-y-0 rounded-l-none min-w-$drawer-width b-r b-r-drawer-border' },
    },
    loading: {
      true: {
        base: 'is-loading',
        icon: 'animate-spin',
      },
    },
  },
})

export type DrawerStyleSlots = (typeof useDrawerStyle)['slots']
export type DrawerStyleProps = VariantProps<typeof useDrawerStyle>
