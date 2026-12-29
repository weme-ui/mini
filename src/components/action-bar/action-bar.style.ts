import type { VariantProps } from '~/utils/styles'
import { createVariants } from '~/utils/styles'

export const useActionBarStyle = createVariants({
  slots: {
    root: 'fixed rounded-lg pointer-events-none left-1/2 -translate-x-1/2 will-change-[transform,opacity] z-popover',
    viewport:
      'flex-(~ y-center) text-sm rounded-inherit px-lg py-md gap-lg bg-action-bar b-(~ action-bar-border) shadow-lg pointer-events-auto',
    selection: 'flex-(~ center) text-nowrap',
    actions: 'flex-(~ 1 y-center) gap-md',
    cleanup: 'flex-(~ center) text-4 p-0.75 rounded-inherit hover:bg-current/10',
    separator: 'w-px h-5 bg-action-bar-border',
  },

  variants: {
    safeArea: {
      true: { root: 'bottom-[calc(env(safe-area-inset-bottom)+var(--action-bar-offset))]' },
      false: { root: 'bottom-$action-bar-offset' },
    },
  },
})

export type ActionBarStyleSlots = (typeof useActionBarStyle)['slots']
export type ActionBarStyleProps = VariantProps<typeof useActionBarStyle>
