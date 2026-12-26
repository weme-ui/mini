import type { VariantProps } from '~/utils/styles'
import { createVariants } from '~/utils/styles'

export const useButtonStyle = createVariants({
  slots: {
    root: 'flex-(inline center) rounded w-fit text-nowrap font-medium select-none cursor-pointer',
    icon: '',
  },

  variants: {
    variant: { solid: '', soft: '', outline: '', ghost: '', plain: '', inverted: '' },
    color: { default: '', accent: '', neutral: '', info: '', success: '', warning: '', error: '' },
    size: {
      xs: { root: 'h-5 text-xs', icon: 'size-3' },
      sm: { root: 'h-6.5 text-xs', icon: 'size-3.5' },
      md: { root: 'h-8 text-sm', icon: 'size-4' },
      lg: { root: 'h-10 text-base', icon: 'size-4.5' },
    },
    scalable: {
      true: {
        root: 'transition-[colors,transform] duration-200 ease-out aria-[pressed=true]:scale-97',
      },
    },
    loading: {
      true: { root: 'is-loading', icon: 'animate-spin' },
    },
    disabled: {
      true: { root: 'is-disabled' },
    },
    square: { true: '' },
  },

  compoundVariants: [
    { size: 'xs', square: false, class: { root: 'px-sm gap-sm' } },
    { size: 'sm', square: false, class: { root: 'px-md gap-sm' } },
    { size: 'md', square: false, class: { root: 'px-md gap-sm' } },
    { size: 'lg', square: false, class: { root: 'px-lg gap-md' } },

    { size: 'xs', square: true, class: { root: 'w-5' } },
    { size: 'sm', square: true, class: { root: 'w-6.5' } },
    { size: 'md', square: true, class: { root: 'w-8' } },
    { size: 'lg', square: true, class: { root: 'w-10' } },

    // #region default
    {
      variant: 'solid',
      color: 'default',
      class: {
        root: 'bg-inverted text-inverted hover:bg-inverted/90 focus-visible:(outline-accent-7 z-raised)',
      },
    },
    {
      variant: 'soft',
      color: 'default',
      class: {
        root: 'bg-muted text-highlighted hover:bg-elevated focus-visible:(outline-accent-7 z-raised)',
      },
    },
    {
      variant: 'outline',
      color: 'default',
      class: {
        root: 'b b-default text-highlighted hover:(bg-muted b-elevated) focus-visible:(outline-accent-7 z-raised)',
      },
    },
    {
      variant: 'ghost',
      color: 'default',
      class: {
        root: 'text-highlighted hover:bg-elevated focus-visible:(outline-accent-7 z-raised)',
      },
    },
    {
      variant: 'plain',
      color: 'default',
      class: {
        root: 'text-default hover:text-highlighted focus-visible:(outline-accent-7 z-raised)',
      },
    },
    {
      variant: 'inverted',
      color: 'default',
      class: {
        root: 'text-bg-inverted bg-text-inverted hover:(text-highlighted bg-elevated) focus-visible:(outline-accent-7 z-raised)',
      },
    },
    // #endregion default

    // #region accent
    {
      variant: 'solid',
      color: 'accent',
      class: { root: 'btn-accent' },
    },
    {
      variant: 'soft',
      color: 'accent',
      class: { root: 'btn-accent-soft' },
    },
    {
      variant: 'outline',
      color: 'accent',
      class: { root: 'btn-accent-outline' },
    },
    {
      variant: 'ghost',
      color: 'accent',
      class: { root: 'btn-accent-ghost' },
    },
    {
      variant: 'plain',
      color: 'accent',
      class: { root: 'btn-accent-plain' },
    },
    {
      variant: 'inverted',
      color: 'accent',
      class: { root: 'btn-accent-inverted' },
    },
    // #endregion accent

    // #region neutral
    {
      variant: 'solid',
      color: 'neutral',
      class: { root: 'btn-neutral' },
    },
    {
      variant: 'soft',
      color: 'neutral',
      class: { root: 'btn-neutral-soft' },
    },
    {
      variant: 'outline',
      color: 'neutral',
      class: { root: 'btn-neutral-outline' },
    },
    {
      variant: 'ghost',
      color: 'neutral',
      class: { root: 'btn-neutral-ghost' },
    },
    {
      variant: 'plain',
      color: 'neutral',
      class: { root: 'btn-neutral-plain' },
    },
    {
      variant: 'inverted',
      color: 'neutral',
      class: { root: 'btn-neutral-inverted' },
    },
    // #endregion neutral

    // #region info
    {
      variant: 'solid',
      color: 'info',
      class: { root: 'btn-info' },
    },
    {
      variant: 'soft',
      color: 'info',
      class: { root: 'btn-info-soft' },
    },
    {
      variant: 'outline',
      color: 'info',
      class: { root: 'btn-info-outline' },
    },
    {
      variant: 'ghost',
      color: 'info',
      class: { root: 'btn-info-ghost' },
    },
    {
      variant: 'plain',
      color: 'info',
      class: { root: 'btn-info-plain' },
    },
    {
      variant: 'inverted',
      color: 'info',
      class: { root: 'btn-info-inverted' },
    },
    // #endregion info

    // #region error
    {
      variant: 'solid',
      color: 'error',
      class: { root: 'btn-error' },
    },
    {
      variant: 'soft',
      color: 'error',
      class: { root: 'btn-error-soft' },
    },
    {
      variant: 'outline',
      color: 'error',
      class: { root: 'btn-error-outline' },
    },
    {
      variant: 'ghost',
      color: 'error',
      class: { root: 'btn-error-ghost' },
    },
    {
      variant: 'plain',
      color: 'error',
      class: { root: 'btn-error-plain' },
    },
    {
      variant: 'inverted',
      color: 'error',
      class: { root: 'btn-error-inverted' },
    },
    // #endregion error

    // #region success
    {
      variant: 'solid',
      color: 'success',
      class: { root: 'btn-success' },
    },
    {
      variant: 'soft',
      color: 'success',
      class: { root: 'btn-success-soft' },
    },
    {
      variant: 'outline',
      color: 'success',
      class: { root: 'btn-success-outline' },
    },
    {
      variant: 'ghost',
      color: 'success',
      class: { root: 'btn-success-ghost' },
    },
    {
      variant: 'plain',
      color: 'success',
      class: { root: 'btn-success-plain' },
    },
    {
      variant: 'inverted',
      color: 'success',
      class: { root: 'btn-success-inverted' },
    },
    // #endregion success

    // #region warning
    {
      variant: 'solid',
      color: 'warning',
      class: { root: 'btn-warning' },
    },
    {
      variant: 'soft',
      color: 'warning',
      class: { root: 'btn-warning-soft' },
    },
    {
      variant: 'outline',
      color: 'warning',
      class: { root: 'btn-warning-outline' },
    },
    {
      variant: 'ghost',
      color: 'warning',
      class: { root: 'btn-warning-ghost' },
    },
    {
      variant: 'plain',
      color: 'warning',
      class: { root: 'btn-warning-plain' },
    },
    {
      variant: 'inverted',
      color: 'warning',
      class: { root: 'btn-warning-inverted' },
    },
    // #endregion warning
  ],

  defaultVariants: {
    variant: 'solid',
    color: 'default',
    size: 'md',
    scalable: true,
  },
})

export type ButtonStyleSlots = (typeof useButtonStyle)['slots']
export type ButtonStyleProps = VariantProps<typeof useButtonStyle>
