<script lang="ts" setup>
import type { DrawerEmits, DrawerProps } from './drawer.props'
import { reactivePick } from '@vueuse/core'
import { AnimatePresence, Motion } from 'motion-v'
import {
  DialogRoot,
  DialogPortal,
  DialogContent,
  DialogOverlay,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
  DialogClose,
  useForwardPropsEmits,
  VisuallyHidden,
} from 'reka-ui'
import { computed, toRef, useSlots } from 'vue'
import { toBoolValue } from '~/utils/props'
import { cn } from '~/utils/styles'
import Icon from '../icon/icon.vue'
import Overlay from '../overlay/overlay.vue'
import { useDrawerStyle } from './drawer.style'

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<DrawerProps>(), {
  side: 'right',
  width: 400,
  height: 300,
  overlay: true,
  dismissible: true,
  loadingIcon: 'ri:loader-line',
  closeIcon: 'ri:close-line',
})

const emits = defineEmits<DrawerEmits>()
const delegated = reactivePick(props, 'defaultOpen', 'open', 'modal', 'unmountOnHide')
const forwarded = useForwardPropsEmits(delegated, emits)

const portalProps = toRef(() => props.portal)
const contentProps = toRef(() => props.content)

const slots = useSlots()
const hasTitle = computed(() => !!slots.title || !!props.title)
const hasDescription = computed(() => !!slots.description || !!props.description)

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

const transition = { duration: 0.2, ease: 'easeInOut' }

const dialogMorph = computed(() => {
  switch (props.side) {
    case 'top':
      return {
        initial: { opacity: 0, top: '-10%' },
        animate: { opacity: 1, top: 0 },
        exit: { opacity: 0, top: '-10%' },
      }
    case 'right':
      return {
        initial: { opacity: 0, right: '-10%' },
        animate: { opacity: 1, right: 0 },
        exit: { opacity: 0, right: '-10%' },
      }
    case 'bottom':
      return {
        initial: { opacity: 0, bottom: '-10%' },
        animate: { opacity: 1, bottom: 0 },
        exit: { opacity: 0, bottom: '-10%' },
      }
    default:
      return {
        initial: { opacity: 0, left: '-10%' },
        animate: { opacity: 1, left: 0 },
        exit: { opacity: 0, left: '-10%' },
      }
  }
})

const ui = computed(() =>
  useDrawerStyle({
    side: props.side,
    loading: toBoolValue(props.loading),
  }),
)
</script>

<template>
  <DialogRoot v-bind="forwarded" v-slot="{ open, close }">
    <DialogTrigger
      :as-child="asChild"
      :data-slot="$attrs['data-slot'] ?? 'drawer-trigger'"
      :class="props.class"
    >
      <slot v-bind="{ open, close }" />
    </DialogTrigger>

    <DialogPortal v-bind="portalProps">
      <AnimatePresence>
        <DialogOverlay v-if="!!overlay" as-child>
          <Overlay :class="cn(ui.overlay(), props.ui?.overlay)" />
        </DialogOverlay>

        <DialogContent
          data-slot="drawer"
          v-bind="{ ...contentProps, ...$attrs }"
          v-on="contentEvents"
          :style="{ '--drawer-width': `${width}px`, '--drawer-height': `${height}px` }"
          as-child
        >
          <Motion
            v-bind="dialogMorph"
            :transition="transition"
            :class="cn(ui.base(), props.ui?.base)"
          >
            <div :class="cn(ui.container(), props.ui?.container)">
              <header v-if="hasTitle || hasDescription" :class="cn(ui.header(), props.ui?.header)">
                <slot v-if="!!loading || !!$slots.icon || !!icon" name="icon">
                  <Icon
                    v-if="!!loading || !!icon"
                    :name="loading ? loadingIcon : (icon ?? '')"
                    :class="cn(ui.icon(), props.ui?.icon)"
                  />
                </slot>

                <div :class="cn(ui.wrapper(), props.ui?.wrapper)">
                  <DialogTitle v-if="hasTitle" :class="cn(ui.title(), props.ui?.title)">
                    <slot name="title">{{ title }}</slot>
                  </DialogTitle>

                  <DialogDescription
                    v-if="hasDescription"
                    :class="cn(ui.description(), props.ui?.description)"
                  >
                    <slot name="description">{{ description }}</slot>
                  </DialogDescription>
                </div>
              </header>

              <div :class="cn(ui.content(), props.ui?.content)">
                <slot name="content" />
              </div>
            </div>

            <footer v-if="!!$slots.footer" :class="cn(ui.footer(), props.ui?.footer)">
              <slot name="footer" />
            </footer>

            <DialogClose v-if="closable" :class="cn(ui.close(), props.ui?.close)">
              <slot name="close">
                <Icon :name="closeIcon" :class="cn(ui.closeIcon(), props.ui?.closeIcon)" />
              </slot>
            </DialogClose>

            <VisuallyHidden v-if="!hasTitle" as-child>
              <DialogTitle></DialogTitle>
            </VisuallyHidden>

            <VisuallyHidden v-if="!hasDescription" as-child>
              <DialogDescription></DialogDescription>
            </VisuallyHidden>
          </Motion>
        </DialogContent>
      </AnimatePresence>
    </DialogPortal>
  </DialogRoot>
</template>
