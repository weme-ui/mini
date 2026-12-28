import type { VariantProps } from '~/utils/styles'
import { createVariants } from '~/utils/styles'

export const useAlertDialogStyle = createVariants({
  slots: {
    base: 'flex-(~ col) rounded-md min-w-90 focus-visible:outline-none select-none gradient-border-vertical gradient-content-(alert-dialog-bg alert-dialog-opacity) shadow-xl overflow-hidden fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-modal',
    content:
      'flex items-start gap-sm p-lg rounded-inherit bg-alert-dialog-content b-b b-b-alert-dialog-border',
    icon: 'size-4 my-1',
    wrapper: 'flex-(~ col) gap-xs',
    title: 'text-(base highlighted) font-semibold',
    description: 'text-(xs subtle) leading-normal',
    actions: 'flex-(~ y-center) justify-end gap-sm p-sm',
    action: '',
    cancel: '',
    overlay: 'fixed inset-0 z-overlay bg-overlay/80',
  },

  variants: {
    variant: {
      default: { icon: 'text-highlighted' },
      accent: { icon: 'text-accent' },
      neutral: { icon: 'text-neutral' },
      info: { icon: 'text-info' },
      success: { icon: 'text-success' },
      warning: { icon: 'text-warning' },
      error: { icon: 'text-error' },
    },
  },

  defaultVariants: {
    variant: 'default',
  },
})

export type AlertDialogStyleSlots = (typeof useAlertDialogStyle)['slots']
export type AlertDialogStyleProps = VariantProps<typeof useAlertDialogStyle>
