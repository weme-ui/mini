<script lang="ts" setup generic="M extends PopoverMode">
import type { PopoverArrowProps, PopoverContentProps } from 'reka-ui'
import type { PopoverEmits, PopoverMode, PopoverProps } from './popover.props'
import { reactivePick } from '@vueuse/core'
import defu from 'defu'
import { AnimatePresence, Motion } from 'motion-v'
import { useForwardPropsEmits } from 'reka-ui'
import { HoverCard, Popover } from 'reka-ui/namespaced'
import { computed, ref, toRef } from 'vue'
import { usePopover } from '~/composables/use-popover'
import { cn } from '~/utils/styles'
import { usePopoverStyle } from './popover.style'

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<PopoverProps<M>>(), {
  mode: 'click' as never,
  side: 'bottom',
  align: 'center',
  openDelay: 0,
  closeDelay: 0,
  dismissible: true,
  arrow: true,
})

const emits = defineEmits<PopoverEmits>()
const delegated =
  props.mode === 'click'
    ? reactivePick(props, 'defaultOpen', 'open', 'openDelay', 'closeDelay')
    : reactivePick(props, 'defaultOpen', 'open', 'modal', 'openDelay', 'closeDelay')
const forwarded = useForwardPropsEmits(delegated, emits)

const open = ref(false)
const portalProps = toRef(() => props.portal)
const contentProps = toRef(
  () =>
    defu(props.content, {
      side: props.side,
      align: props.align,
      sideOffset: 6,
      collisionPadding: 6,
    }) as PopoverContentProps,
)

const Component = computed(() => (props.mode === 'hover' ? HoverCard : Popover))

const contentEvents = computed(() => {
  if (!props.dismissible) {
    const events = ['pointerDownOutside', 'interactOutside', 'escapeKeyDown']

    return events.reduce(
      (acc, curr) => {
        acc[curr] = (e: Event) => {
          e.preventDefault()
          emits('close:prevent')
        }
        return acc
      },
      {} as Record<(typeof events)[number], (e: Event) => void>,
    )
  }

  return {}
})

const morph = usePopover({
  open,
  height: 'auto',
  side: contentProps.value.side,
  offset: contentProps.value.sideOffset,
})

const ui = usePopoverStyle()
</script>

<template>
  <Component.Root
    v-model:open="open"
    v-slot="{ open, close }: { open: boolean; close?: () => void }"
    v-bind="forwarded"
  >
    <Component.Trigger
      v-if="!!$slots.default"
      :data-slot="$attrs['data-slot'] ?? 'popover-trigger'"
      :data-mode="mode"
      :reference="reference"
      :class="props.class"
      :as-child="asChild"
    >
      <slot :open="open" />
    </Component.Trigger>

    <Component.Anchor
      v-if="'Anchor' in Component && !!$slots.anchor"
      :data-slot="$attrs['data-slot'] ?? 'popover-anchor'"
      :reference="reference"
      :class="props.class"
      :as-child="asChild"
    >
      <slot name="anchor" v-bind="close ? { close } : {}" />
    </Component.Anchor>

    <Component.Portal v-bind="portalProps">
      <AnimatePresence>
        <Component.Content
          v-bind="{ ...contentProps, ...$attrs }"
          v-on="contentEvents"
          data-slot="popover"
          :class="cn(ui.content(), props.ui?.content)"
          as-child
        >
          <Motion :initial="morph.initial" :animate="morph.animate" :transition="morph.transition">
            <slot name="content" v-bind="close ? { close } : {}" />

            <Component.Arrow
              v-if="arrow !== false"
              v-bind="typeof arrow === 'object' ? arrow : {}"
              :class="cn(ui.arrow(), props.ui?.arrow)"
            />
          </Motion>
        </Component.Content>
      </AnimatePresence>
    </Component.Portal>
  </Component.Root>
</template>
