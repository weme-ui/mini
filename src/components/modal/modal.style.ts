import type { VariantProps } from '~/utils/styles'
import { createVariants } from '~/utils/styles'

export const useModalStyle = createVariants({
  slots: {
    base: 'flex-(~ col) rounded-lg focus-visible:outline-none select-none gradient-border-vertical gradient-content-(modal-bg modal-opacity) overflow-hidden fixed z-modal',
    header: 'flex items-start gap-sm px-lg py-sm',
    icon: 'size-4 my-1 text-subtle',
    wrapper: 'flex-(~ 1 col)',
    title: 'text-(base highlighted) font-semibold',
    description: 'text-(xs subtle) leading-normal',
    content: 'flex-1 gap-sm p-lg text-sm rounded-inherit bg-modal-content b-(~ modal-border)',
    footer: 'flex justify-end gap-sm p-sm',
    close: 'absolute top-2 right-2 p- rounded-lg transition-colors hover:bg-current/10',
    closeIcon: 'size-4',
    overlay: 'fixed inset-0 z-overlay bg-overlay/80',
  },

  variants: {
    fullscreen: {
      true: { base: 'inset-0' },
      false: { base: 'min-w-90 shadow-xl top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2' },
    },
    loading: {
      true: {
        base: 'is-loading',
        icon: 'animate-spin',
      },
    },
  },
})

export type ModalStyleSlots = (typeof useModalStyle)['slots']
export type ModalStyleProps = VariantProps<typeof useModalStyle>
