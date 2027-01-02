import type { VariantProps } from '~/utils/styles'
import { createVariants } from '~/utils/styles'

export const useAlertStyle = createVariants({
  slots: {
    root: 'relative p-lg rounded-md',
    wrapper: 'flex items-start grow-1 gap-sm',
    icon: 'my-0.5',
    content: 'flex-(~ 1 col) gap-xs',
    title: 'font-medium text-sm',
    description: 'text-xs op-70',
    actions: 'flex items-start',
    external: 'flex-(~ x-center) size-4 items-start',
    close: '',
    closeIcon: 'size-4',
  },

  variants: {
    variant: { soft: '', outline: '', inverted: '' },
    color: { default: '', accent: '', neutral: '', info: '', success: '', warning: '', error: '' },
    clickable: { true: '' },
  },

  compoundVariants: [
    // #region default
    { variant: 'soft', color: 'default', class: { root: 'bg-muted text-highlighted' } },
    {
      variant: 'outline',
      color: 'default',
      class: { root: 'b-(~ default)' },
    },
    { variant: 'inverted', color: 'default', class: { root: 'bg-text-inverted text-bg-inverted' } },
    // #endregion

    // #region accent
    { variant: 'soft', color: 'accent', class: { root: 'box-accent-soft' } },
    { variant: 'outline', color: 'accent', class: { root: 'box-accent-outline' } },
    { variant: 'inverted', color: 'accent', class: { root: 'box-accent-inverted' } },
    // #endregion

    // #region neutral
    { variant: 'soft', color: 'neutral', class: { root: 'box-neutral-soft' } },
    { variant: 'outline', color: 'neutral', class: { root: 'box-neutral-outline' } },
    { variant: 'inverted', color: 'neutral', class: { root: 'box-neutral-inverted' } },
    // #endregion

    // #region info
    { variant: 'soft', color: 'info', class: { root: 'box-info-soft' } },
    { variant: 'outline', color: 'info', class: { root: 'box-info-outline' } },
    { variant: 'inverted', color: 'info', class: { root: 'box-info-inverted' } },
    // #endregion

    // #region success
    { variant: 'soft', color: 'success', class: { root: 'box-success-soft' } },
    { variant: 'outline', color: 'success', class: { root: 'box-success-outline' } },
    { variant: 'inverted', color: 'success', class: { root: 'box-success-inverted' } },
    // #endregion

    // #region warning
    { variant: 'soft', color: 'warning', class: { root: 'box-warning-soft' } },
    { variant: 'outline', color: 'warning', class: { root: 'box-warning-outline' } },
    { variant: 'inverted', color: 'warning', class: { root: 'box-warning-inverted' } },
    // #endregion

    // #region error
    { variant: 'soft', color: 'error', class: { root: 'box-error-soft' } },
    { variant: 'outline', color: 'error', class: { root: 'box-error-outline' } },
    { variant: 'inverted', color: 'error', class: { root: 'box-error-inverted' } },
    // #endregion
  ],
})

export type AlertStyleSlots = (typeof useAlertStyle)['slots']
export type AlertStyleProps = VariantProps<typeof useAlertStyle>
