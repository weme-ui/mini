import type { VariantProps } from '~/utils/styles'
import { createVariants } from '~/utils/styles'

export const useIconTileStyle = createVariants({
  slots: {
    root: 'relative flex-(inline center) rounded align-middle',
    icon: '',
  },

  variants: {
    variant: { solid: '', soft: '', outline: '', frame: '', inverted: '' },
    color: { default: '', accent: '', neutral: '', info: '', success: '', warning: '', error: '' },
    size: {
      xs: { root: 'size-6' },
      sm: { root: 'size-8' },
      md: { root: 'size-10' },
      lg: { root: 'size-12' },
      xl: { root: 'size-14' },
    },
  },

  compoundVariants: [
    { variant: ['solid', 'soft', 'outline', 'inverted'], size: 'xs', class: { icon: 'size-3' } },
    { variant: ['solid', 'soft', 'outline', 'inverted'], size: 'sm', class: { icon: 'size-4' } },
    { variant: ['solid', 'soft', 'outline', 'inverted'], size: 'md', class: { icon: 'size-4.5' } },
    { variant: ['solid', 'soft', 'outline', 'inverted'], size: 'lg', class: { icon: 'size-6' } },
    { variant: ['solid', 'soft', 'outline', 'inverted'], size: 'xl', class: { icon: 'size-7' } },

    { variant: 'frame', size: 'xs', class: { icon: 'size-2' } },
    { variant: 'frame', size: 'sm', class: { icon: 'size-3' } },
    { variant: 'frame', size: 'md', class: { icon: 'size-4' } },
    { variant: 'frame', size: 'lg', class: { icon: 'size-5' } },
    { variant: 'frame', size: 'xl', class: { icon: 'size-6' } },

    // #region solid
    { variant: 'solid', color: 'default', class: { root: 'bg-inverted text-inverted' } },
    { variant: 'solid', color: 'accent', class: { root: 'box-accent' } },
    { variant: 'solid', color: 'neutral', class: { root: 'box-neutral' } },
    { variant: 'solid', color: 'info', class: { root: 'box-info' } },
    { variant: 'solid', color: 'success', class: { root: 'box-success' } },
    { variant: 'solid', color: 'warning', class: { root: 'box-warning' } },
    { variant: 'solid', color: 'error', class: { root: 'box-error' } },
    // #endregion

    // #region soft
    { variant: 'soft', color: 'default', class: { root: 'bg-muted text-highlighted' } },
    { variant: 'soft', color: 'accent', class: { root: 'box-accent-soft' } },
    { variant: 'soft', color: 'neutral', class: { root: 'box-neutral-soft' } },
    { variant: 'soft', color: 'info', class: { root: 'box-info-soft' } },
    { variant: 'soft', color: 'success', class: { root: 'box-success-soft' } },
    { variant: 'soft', color: 'warning', class: { root: 'box-warning-soft' } },
    { variant: 'soft', color: 'error', class: { root: 'box-error-soft' } },
    // #endregion

    // #region outline
    {
      variant: 'outline',
      color: 'default',
      class: { root: 'bg-muted text-highlighted b-(~ elevated)' },
    },
    { variant: 'outline', color: 'accent', class: { root: 'box-accent-outline' } },
    { variant: 'outline', color: 'neutral', class: { root: 'box-neutral-outline' } },
    { variant: 'outline', color: 'info', class: { root: 'box-info-outline' } },
    { variant: 'outline', color: 'success', class: { root: 'box-success-outline' } },
    { variant: 'outline', color: 'warning', class: { root: 'box-warning-outline' } },
    { variant: 'outline', color: 'error', class: { root: 'box-error-outline' } },
    // #endregion

    // #region frame
    {
      variant: 'frame',
      color: 'default',
      class: {
        root: [
          'isolate p-0.75 bg-transparent text-highlighted b-(~ default/80)',
          'after:(absolute content-[""] inset-0.75 z-[-1] b-(~ elevated) rounded-inherit)',
        ].join(' '),
      },
    },
    { variant: 'frame', color: 'accent', class: { root: 'box-accent-frame' } },
    { variant: 'frame', color: 'neutral', class: { root: 'box-neutral-frame' } },
    { variant: 'frame', color: 'info', class: { root: 'box-info-frame' } },
    { variant: 'frame', color: 'success', class: { root: 'box-success-frame' } },
    { variant: 'frame', color: 'warning', class: { root: 'box-warning-frame' } },
    { variant: 'frame', color: 'error', class: { root: 'box-error-frame' } },
    // #endregion

    // #region inverted
    { variant: 'inverted', color: 'default', class: { root: 'bg-text-inverted text-bg-inverted' } },
    { variant: 'inverted', color: 'accent', class: { root: 'box-accent-inverted' } },
    { variant: 'inverted', color: 'neutral', class: { root: 'box-neutral-inverted' } },
    { variant: 'inverted', color: 'info', class: { root: 'box-info-inverted' } },
    { variant: 'inverted', color: 'success', class: { root: 'box-success-inverted' } },
    { variant: 'inverted', color: 'warning', class: { root: 'box-warning-inverted' } },
    { variant: 'inverted', color: 'error', class: { root: 'box-error-inverted' } },
    // #endregion
  ],

  defaultVariants: {
    variant: 'solid',
    color: 'default',
    size: 'md',
  },
})

export type IconTileStyleSlots = (typeof useIconTileStyle)['slots']
export type IconTileStyleProps = VariantProps<typeof useIconTileStyle>
