import type { VariantProps } from '~/utils/styles'
import { createVariants } from '~/utils/styles'

export const useTabsStyle = createVariants({
  slots: {
    root: 'flex',
    wrapper: 'flex',
    list: 'relative flex',
    indicator: 'absolute z-raised',
    trigger:
      'relative flex-(~ center) z-raised transition-colors text-subtle disabled:is-disabled data-[active]:font-medium focus-visible:outline-accent',
    icon: '',
    label: 'flex-1 text-nowrap',
    actions: 'flex-(~ 1) items-center justify-end',
    content: 'flex-1 focus-visible:outline-none',
  },

  variants: {
    variant: {
      line: { indicator: 'bg-inverted', trigger: 'data-[active]:text-highlighted' },
      pill: { indicator: 'bg-inverted', trigger: 'data-[active]:text-inverted' },
      capsule: {
        list: 'self-start bg-muted p-1',
        indicator: 'bg-default shadow-sm',
        trigger: 'data-[active]:text-highlighted',
      },
    },
    side: {
      top: { indicator: 'w-$reka-tabs-indicator-size' },
      bottom: { indicator: 'w-$reka-tabs-indicator-size' },
      left: { indicator: 'h-$reka-tabs-indicator-size w-full' },
      right: { indicator: 'h-$reka-tabs-indicator-size w-full' },
    },
    size: {
      sm: { root: 'text-xs', trigger: 'px-sm gap-xs', list: 'gap-xs', content: 'px-sm' },
      md: { root: 'text-sm', trigger: ' px-md gap-sm', list: 'gap-sm', content: 'px-md' },
      lg: { root: 'text-base', trigger: 'px-lg gap-sm', list: 'gap-md', content: 'px-lg' },
    },
    radius: { none: '', xs: '', sm: '', md: '', lg: '', full: '' },
    animate: {
      true: { indicator: 'transition-transform duration-200 ease-in-out' },
    },
  },

  compoundVariants: [
    { side: ['top', 'bottom'], class: { root: 'flex-col' } },
    { side: ['left', 'right'], class: { root: 'flex-row', list: 'flex-col' } },

    { size: 'sm', side: ['top', 'bottom'], class: { content: 'py-md' } },
    { size: 'sm', side: ['left', 'right'], class: { content: 'px-sm' } },
    { size: 'md', side: ['top', 'bottom'], class: { content: 'py-lg' } },
    { size: 'md', side: ['left', 'right'], class: { content: 'py-sm' } },
    { size: 'lg', side: ['top', 'bottom'], class: { content: 'py-lg' } },
    { size: 'lg', side: ['left', 'right'], class: { content: 'px-sm' } },

    {
      variant: 'line',
      side: 'top',
      class: { indicator: 'h-0.5 -bottom-px', content: 'b-(t default)' },
    },
    {
      variant: 'line',
      side: 'bottom',
      class: { indicator: 'h-0.5 -top-px', content: 'b-(b default)' },
    },
    {
      variant: 'line',
      side: 'left',
      class: { indicator: 'w-0.5 -right-px', content: 'b-(l default)' },
    },
    {
      variant: 'line',
      side: 'right',
      class: { indicator: 'w-0.5 -left-px', content: 'b-(r default)' },
    },

    { variant: 'pill', radius: 'xs', class: { indicator: 'rounded-xs' } },
    { variant: 'pill', radius: 'sm', class: { indicator: 'rounded-sm' } },
    { variant: 'pill', radius: 'md', class: { indicator: 'rounded-md' } },
    { variant: 'pill', radius: 'lg', class: { indicator: 'rounded-lg' } },
    { variant: 'pill', radius: 'full', class: { indicator: 'rounded-full' } },

    {
      variant: 'capsule',
      side: ['top', 'bottom'],
      class: { indicator: 'translate-x-[calc(var(--reka-tabs-indicator-position)-4px)]' },
    },
    {
      variant: 'capsule',
      side: ['left', 'right'],
      class: {
        indicator: 'w-[calc(100%-8px)] translate-y-[calc(var(--reka-tabs-indicator-position)-4px)]',
      },
    },

    {
      variant: 'capsule',
      radius: 'xs',
      class: { list: 'rounded-xs', trigger: 'rounded-xs', indicator: 'rounded-xs' },
    },
    {
      variant: 'capsule',
      radius: 'sm',
      class: { list: 'rounded-sm', trigger: 'rounded-sm', indicator: 'rounded-sm' },
    },
    {
      variant: 'capsule',
      radius: 'md',
      class: { list: 'rounded-md', trigger: 'rounded-md', indicator: 'rounded-md' },
    },
    {
      variant: 'capsule',
      radius: 'lg',
      class: { list: 'rounded-lg', trigger: 'rounded-lg', indicator: 'rounded-lg' },
    },
    {
      variant: 'capsule',
      radius: 'full',
      class: { list: 'rounded-full', trigger: 'rounded-full', indicator: 'rounded-full' },
    },

    { variant: 'line', size: 'sm', class: { trigger: 'h-6' } },
    { variant: 'line', size: 'md', class: { trigger: 'h-8' } },
    { variant: 'line', size: 'lg', class: { trigger: 'h-10' } },

    { variant: 'pill', size: 'sm', class: { indicator: 'h-4', trigger: 'h-4' } },
    { variant: 'pill', size: 'md', class: { indicator: 'h-6', trigger: 'h-6' } },
    { variant: 'pill', size: 'lg', class: { indicator: 'h-8', trigger: 'h-8' } },

    { variant: 'capsule', size: 'sm', class: { indicator: 'h-5', trigger: 'h-5' } },
    { variant: 'capsule', size: 'md', class: { indicator: 'h-6', trigger: 'h-6' } },
    { variant: 'capsule', size: 'lg', class: { indicator: 'h-8', trigger: 'h-8' } },

    {
      variant: ['pill', 'line'],
      side: ['top', 'bottom'],
      class: { indicator: 'translate-x-$reka-tabs-indicator-position' },
    },
    {
      variant: ['pill', 'line'],
      side: ['left', 'right'],
      class: { indicator: 'translate-y-$reka-tabs-indicator-position', wrapper: 'flex-col' },
    },
  ],
})

export type TabsStyleSlots = (typeof useTabsStyle)['slots']
export type TabsStyleProps = VariantProps<typeof useTabsStyle>
