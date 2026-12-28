<script lang="ts" setup>
import type { AlertDialogEmits, AlertDialogProps } from './alert-dialog.props'
import { reactivePick } from '@vueuse/core'
import { AnimatePresence, Motion } from 'motion-v'
import {
  AlertDialogRoot,
  AlertDialogTrigger,
  AlertDialogPortal,
  AlertDialogOverlay,
  AlertDialogContent,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogCancel,
  AlertDialogAction,
  VisuallyHidden,
  useForwardPropsEmits,
} from 'reka-ui'
import { computed, toRef, useSlots } from 'vue'
import { cn } from '~/utils/styles'
import Button from '../button/button.vue'
import Icon from '../icon/icon.vue'
import { useAlertDialogStyle } from './alert-dialog.style'

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<AlertDialogProps>(), {
  variant: 'default',
  overlay: true,
})

const emits = defineEmits<AlertDialogEmits>()
const delegated = reactivePick(props, 'defaultOpen', 'open', 'unmountOnHide')
const forwarded = useForwardPropsEmits(delegated, emits)

const portalProps = toRef(() => props.portal)
const contentProps = toRef(() => props.content)

const slots = useSlots()
const hasTitle = computed(() => !!slots.title || !!props.title)
const hasDescription = computed(() => !!slots.description || !!props.description)

const resolvedIcon = computed(() => {
  switch (props.status) {
    case 'info':
      return 'ri:information-line'
    case 'success':
      return 'ri:checkbox-circle-line'
    case 'warning':
      return 'ri:alert-line'
    case 'error':
      return 'ri:indeterminate-circle-line'
    default:
      return props.icon
  }
})

const resolvedVariant = computed(() => {
  switch (props.status) {
    case 'info':
      return 'info'
    case 'success':
      return 'success'
    case 'warning':
      return 'warning'
    case 'error':
      return 'error'
    default:
      return props.variant
  }
})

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

const morph = {
  dialog: {
    initial: { opacity: 0, top: '51%', scale: 0.9 },
    animate: { opacity: 1, top: '50%', scale: 1 },
    exit: { opacity: 0, top: '51%', scale: 0.9 },
  },
  overlay: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
  },
  transition: { duration: 0.2, ease: 'easeInOut' },
}

const ui = computed(() =>
  useAlertDialogStyle({
    variant: resolvedVariant.value,
  }),
)

function handleConfirm() {
  emits('confirm')
}
</script>

<template>
  <AlertDialogRoot v-bind="forwarded" v-slot="{ open, close }">
    <AlertDialogTrigger
      :as-child="asChild"
      :data-slot="$attrs['data-slot'] ?? 'alert-dialog-trigger'"
      :class="props.class"
    >
      <slot v-bind="{ open, close }" />
    </AlertDialogTrigger>

    <AlertDialogPortal v-bind="portalProps">
      <AnimatePresence>
        <AlertDialogOverlay
          v-if="!!overlay"
          v-bind="typeof overlay === 'object' ? overlay : {}"
          as-child
        >
          <Motion
            v-bind="morph.overlay"
            :transition="morph.transition"
            :class="cn(ui.overlay(), props.ui?.overlay)"
          />
        </AlertDialogOverlay>

        <AlertDialogContent
          v-bind="{ ...contentProps, ...$attrs }"
          v-on="contentEvents"
          data-slot="alert-dialog"
          as-child
        >
          <Motion
            v-bind="morph.dialog"
            :transition="morph.transition"
            :class="cn(ui.base(), props.ui?.base)"
          >
            <div :class="cn(ui.content(), props.ui?.content)">
              <slot v-if="!!$slots.icon || !!resolvedIcon" name="icon">
                <Icon
                  v-if="!!resolvedIcon"
                  :name="resolvedIcon"
                  :class="cn(ui.icon(), props.ui?.icon)"
                />
              </slot>

              <div v-if="hasTitle || hasDescription" :class="cn(ui.wrapper(), props.ui?.wrapper)">
                <AlertDialogTitle v-if="hasTitle" :class="cn(ui.title(), props.ui?.title)">
                  <slot name="title">{{ title }}</slot>
                </AlertDialogTitle>

                <AlertDialogDescription
                  v-if="hasDescription"
                  :class="cn(ui.description(), props.ui?.description)"
                >
                  <slot name="description">{{ description }}</slot>
                </AlertDialogDescription>
              </div>
            </div>

            <div :class="cn(ui.actions(), props.ui?.actions)">
              <AlertDialogCancel :class="cn(ui.cancel(), props.ui?.cancel)" as-child>
                <slot name="cancel">
                  <Button :label="cancelText" :icon="cancelIcon" variant="ghost" size="sm" />
                </slot>
              </AlertDialogCancel>

              <AlertDialogAction
                :class="cn(ui.action(), props.ui?.action)"
                as-child
                @click="handleConfirm"
              >
                <slot name="action">
                  <Button
                    :label="actionText"
                    :icon="actionIcon"
                    :color="resolvedVariant"
                    size="sm"
                  />
                </slot>
              </AlertDialogAction>
            </div>

            <VisuallyHidden v-if="!hasTitle" as-child>
              <AlertDialogTitle></AlertDialogTitle>
            </VisuallyHidden>

            <VisuallyHidden v-if="!hasDescription" as-child>
              <AlertDialogDescription></AlertDialogDescription>
            </VisuallyHidden>
          </Motion>
        </AlertDialogContent>
      </AnimatePresence>
    </AlertDialogPortal>
  </AlertDialogRoot>
</template>
