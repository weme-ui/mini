import type { VariantProps } from '~/utils/styles'
import { createVariants } from '~/utils/styles'

export const useSeparatorStyle = createVariants({
  slots: {
    root: 'relative',
    label: 'text-(xs subtle) px-md select-none',
    line: '',
  },

  variants: {
    variant: {
      solid: { line: 'b-solid' },
      dashed: { line: 'b-dashed' },
      dotted: { line: 'b-dotted' },
      gradient: {},
    },
    color: { default: '', elevated: '', inverted: '' },
    orientation: {
      horizontal: { line: 'w-full h-px' },
      vertical: { line: 'w-px h-full' },
    },
    labelPosition: { none: '', start: '', end: '', center: '' },
  },

  compoundVariants: [
    {
      color: 'default',
      variant: ['solid', 'dashed', 'dotted'],
      class: { line: 'b-default' },
    },
    {
      color: 'elevated',
      variant: ['solid', 'dashed', 'dotted'],
      class: { line: 'b-elevated' },
    },
    {
      color: 'inverted',
      variant: ['solid', 'dashed', 'dotted'],
      class: { line: 'b-inverted' },
    },

    {
      variant: 'gradient',
      labelPosition: 'none',
      class: { line: 'from-transparent to-transparent' },
    },

    {
      color: 'default',
      variant: 'gradient',
      labelPosition: 'none',
      class: { line: 'via-border' },
    },
    {
      color: 'elevated',
      variant: 'gradient',
      labelPosition: 'none',
      class: { line: 'via-border-elevated' },
    },
    {
      color: 'inverted',
      variant: 'gradient',
      labelPosition: 'none',
      class: { line: 'via-border-inverted' },
    },

    {
      color: 'default',
      variant: 'gradient',
      labelPosition: 'start',
      class: { line: 'from-border' },
    },
    {
      color: 'elevated',
      variant: 'gradient',
      labelPosition: 'start',
      class: { line: 'from-border-elevated' },
    },
    {
      color: 'inverted',
      variant: 'gradient',
      labelPosition: 'start',
      class: { line: 'from-border-inverted' },
    },

    {
      color: 'default',
      variant: 'gradient',
      labelPosition: 'end',
      class: { line: 'to-border' },
    },
    {
      color: 'elevated',
      variant: 'gradient',
      labelPosition: 'end',
      class: { line: 'to-border-elevated' },
    },
    {
      color: 'inverted',
      variant: 'gradient',
      labelPosition: 'end',
      class: { line: 'to-border-inverted' },
    },

    {
      orientation: 'horizontal',
      variant: 'gradient',
      class: { line: 'bg-linear-to-r' },
    },
    {
      orientation: 'vertical',
      variant: 'gradient',
      class: { line: 'bg-linear-to-b' },
    },

    {
      orientation: 'horizontal',
      variant: ['solid', 'dashed', 'dotted'],
      class: { line: 'b-t' },
    },
    {
      orientation: 'vertical',
      variant: ['solid', 'dashed', 'dotted'],
      class: { line: 'b-r' },
    },

    {
      orientation: 'horizontal',
      labelPosition: ['start', 'center', 'end'],
      class: { root: 'items-center', line: 'w-auto flex-1' },
    },

    { labelPosition: ['start', 'center', 'end'], class: { root: 'flex' } },
  ],

  defaultVariants: {
    variant: 'solid',
    color: 'default',
    orientation: 'horizontal',
    labelPosition: 'center',
  },
})

export type SeparatorStyleSlots = (typeof useSeparatorStyle)['slots']
export type SeparatorStyleProps = VariantProps<typeof useSeparatorStyle>
