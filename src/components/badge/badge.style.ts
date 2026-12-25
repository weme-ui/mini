import type { VariantProps } from '~/utils/styles'
import { createVariants } from '~/utils/styles'

export const useBadgeStyle = createVariants({
  slots: {
    root: 'flex-(inline center) rounded-md w-fit text-nowrap font-medium select-none',
    icon: '',
  },

  variants: {
    variant: { solid: '', soft: '', outline: '', inverse: '' },
    color: { default: '', accent: '', neutral: '', info: '', success: '', warning: '', error: '' },
    size: {
      xs: { root: 'h-4 text-xs px-1', icon: 'size-3' },
      sm: { root: 'h-5 text-xs px-1.25', icon: 'size-3.5' },
      md: { root: 'h-6 text-xs px-1.5', icon: 'size-4' },
      lg: { root: 'h-7 text-sm px-2', icon: 'size-4.5' },
    },
    clickable: {
      true: {
        root: 'cursor-pointer transition-[colors,transform] duration-200 ease-out aria-[pressed=true]:scale-97',
      },
    },
    iconOnly: { true: '' },
  },

  compoundVariants: [
    // #region default
    { variant: 'solid', color: 'default', class: { root: 'bg-inverted text-inverted' } },
    { variant: 'soft', color: 'default', class: { root: 'bg-muted text-highlighted' } },
    { variant: 'outline', color: 'default', class: { root: 'b b-default text-highlighted' } },
    { variant: 'inverse', color: 'default', class: { root: 'bg-text-inverted text-bg-inverted' } },
    // #endregion

    // #region accent
    { variant: 'solid', color: 'accent', class: { root: 'box-accent' } },
    { variant: 'soft', color: 'accent', class: { root: 'box-accent-soft' } },
    { variant: 'outline', color: 'accent', class: { root: 'box-accent-outline' } },
    { variant: 'inverse', color: 'accent', class: { root: 'box-accent-inverse' } },
    // #endregion

    // #region neutral
    { variant: 'solid', color: 'neutral', class: { root: 'box-neutral' } },
    { variant: 'soft', color: 'neutral', class: { root: 'box-neutral-soft' } },
    { variant: 'outline', color: 'neutral', class: { root: 'box-neutral-outline' } },
    { variant: 'inverse', color: 'neutral', class: { root: 'box-neutral-inverse' } },
    // #endregion

    // #region info
    { variant: 'solid', color: 'info', class: { root: 'box-info' } },
    { variant: 'soft', color: 'info', class: { root: 'box-info-soft' } },
    { variant: 'outline', color: 'info', class: { root: 'box-info-outline' } },
    { variant: 'inverse', color: 'info', class: { root: 'box-info-inverse' } },
    // #endregion

    // #region success
    { variant: 'solid', color: 'success', class: { root: 'box-success' } },
    { variant: 'soft', color: 'success', class: { root: 'box-success-soft' } },
    { variant: 'outline', color: 'success', class: { root: 'box-success-outline' } },
    { variant: 'inverse', color: 'success', class: { root: 'box-success-inverse' } },
    // #endregion

    // #region warning
    { variant: 'solid', color: 'warning', class: { root: 'box-warning' } },
    { variant: 'soft', color: 'warning', class: { root: 'box-warning-soft' } },
    { variant: 'outline', color: 'warning', class: { root: 'box-warning-outline' } },
    { variant: 'inverse', color: 'warning', class: { root: 'box-warning-inverse' } },
    // #endregion

    // #region error
    { variant: 'solid', color: 'error', class: { root: 'box-error' } },
    { variant: 'soft', color: 'error', class: { root: 'box-error-soft' } },
    { variant: 'outline', color: 'error', class: { root: 'box-error-outline' } },
    { variant: 'inverse', color: 'error', class: { root: 'box-error-inverse' } },
    // #endregion
  ],

  defaultVariants: {
    variant: 'solid',
    color: 'default',
    size: 'md',
  },
})

export type BadgeStyleSlots = (typeof useBadgeStyle)['slots']
export type BadgeStyleProps = VariantProps<typeof useBadgeStyle>
