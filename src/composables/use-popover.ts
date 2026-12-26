import type { Options } from 'motion-v'
import type { PopoverContentProps } from 'reka-ui'
import type { ComputedRef, MaybeRefOrGetter, Ref } from 'vue'
import { computed, ref, toValue } from 'vue'

export interface UsePopoverOptions {
  open?: Ref<boolean>
  height?: MaybeRefOrGetter<number | 'auto'>
  side?: MaybeRefOrGetter<PopoverContentProps['side']>
  offset?: MaybeRefOrGetter<number>
}

export function usePopover(options: UsePopoverOptions = {}): ComputedRef<Options> {
  const open = options.open ?? ref(false)
  const height = open ? toValue(options.height) || 0 : 0
  const side = toValue(options.side) || 'bottom'
  const offset = toValue(options.offset) || 6

  const initialY = computed(() => (side === 'left' || side === 'right' ? -offset : 0))
  const animateY = computed(() => {
    if (side === 'left' || side === 'right') return 0
    return side === 'bottom' ? offset : -offset
  })

  return computed(() => ({
    initial: {
      height: 0,
      opacity: 0,
      y: initialY.value,
    },
    animate: {
      height,
      opacity: open ? 1 : 0,
      y: open ? animateY.value : 0,
    },
    transition: {
      type: 'spring',
      duration: 0.5,
      bounce: 0.2,
    },
  }))
}
