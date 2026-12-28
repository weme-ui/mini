<script lang="ts" setup>
import type { ModalEmits, ModalProps } from './modal.props'
import { reactivePick } from '@vueuse/core'
import { AnimatePresence, Motion } from 'motion-v'
import {
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogRoot,
  DialogTitle,
  DialogTrigger,
  VisuallyHidden,
  useForwardPropsEmits,
} from 'reka-ui'
import { computed, toRef, useSlots } from 'vue'
import { toBoolValue } from '~/utils/props'
import { cn } from '~/utils/styles'
import Icon from '../icon/icon.vue'
import { useModalStyle } from './modal.style'

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<ModalProps>(), {
  overlay: true,
  dismissible: true,
  loadingIcon: 'ri:loader-line',
  closeIcon: 'ri:close-line',
})

const emits = defineEmits<ModalEmits>()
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

const morph = computed(() => ({
  dialog: {
    initial: { opacity: 0, top: props.fullscreen ? '0' : '51%', scale: 0.9 },
    animate: { opacity: 1, top: props.fullscreen ? '0' : '50%', scale: 1 },
    exit: { opacity: 0, top: props.fullscreen ? '0' : '51%', scale: 0.9 },
  },
  overlay: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
  },
  transition: { duration: 0.2, ease: 'easeInOut' },
}))

const ui = computed(() =>
  useModalStyle({
    fullscreen: toBoolValue(props.fullscreen),
    loading: toBoolValue(props.loading),
  }),
)
</script>

<template>
  <DialogRoot v-bind="forwarded" v-slot="{ open, close }">
    <DialogTrigger
      :as-child="asChild"
      :data-slot="$attrs['data-slot'] ?? 'modal-trigger'"
      :class="props.class"
    >
      <slot v-bind="{ open, close }" />
    </DialogTrigger>

    <DialogPortal v-bind="portalProps">
      <AnimatePresence>
        <DialogOverlay
          v-if="!!overlay"
          v-bind="typeof overlay === 'object' ? overlay : {}"
          as-child
        >
          <Motion
            v-bind="morph.overlay"
            :transition="morph.transition"
            :class="cn(ui.overlay(), props.ui?.overlay)"
          />
        </DialogOverlay>

        <DialogContent v-bind="{ ...contentProps, ...$attrs }" v-on="contentEvents" as-child>
          <Motion
            v-bind="morph.dialog"
            data-slot="modal"
            :transition="morph.transition"
            :class="cn(ui.base(), props.ui?.base)"
          >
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
