import type { VariantProps } from '~/utils/styles'
import { createVariants } from '~/utils/styles'

export const useButtonGroupStyle = createVariants({
  slots: {
    root: 'flex w-fit h-fit',
    button: '',
    separator: 'bg-border',
  },

  variants: {
    orientation: {
      horizontal: { separator: 'w-px' },
      vertical: { root: 'flex-col items-stretch', button: 'w-full', separator: 'h-px' },
    },
    gap: {
      none: {},
      xs: { root: 'gap-xs' },
      sm: { root: 'gap-sm' },
      md: { root: 'gap-md' },
      lg: { root: 'gap-lg' },
    },
    separator: { true: '' },
    disabled: {
      true: { root: 'is-disabled' },
    },
  },

  compoundVariants: [
    {
      orientation: 'horizontal',
      gap: 'none',
      class: {
        button:
          'data-[order=first]:rounded-r-none data-[order=last]:rounded-l-none data-[order=between]:rounded-none',
      },
    },
    {
      orientation: 'horizontal',
      gap: 'none',
      separator: false,
      class: { button: 'data-[order=first]:border-r-0 data-[order=between]:border-r-0' },
    },

    {
      orientation: 'vertical',
      gap: 'none',
      class: {
        button:
          'data-[order=first]:rounded-b-none data-[order=last]:rounded-t-none data-[order=between]:rounded-none',
      },
    },
    {
      orientation: 'vertical',
      gap: 'none',
      separator: false,
      class: { button: 'data-[order=first]:border-b-0 data-[order=between]:border-b-0' },
    },
  ],

  defaultVariants: {
    orientation: 'horizontal',
    gap: 'md',
  },
})

export type ButtonGroupStyleSlots = (typeof useButtonGroupStyle)['slots']
export type ButtonGroupStyleProps = VariantProps<typeof useButtonGroupStyle>
