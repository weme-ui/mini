<script lang="ts" setup>
import type { AlertEmits, AlertProps } from './alert.props'
import { reactivePick } from '@vueuse/core'
import { Presence, Primitive, useForwardPropsEmits, useId } from 'reka-ui'
import { computed, ref, useAttrs, useSlots } from 'vue'
import { cn } from '~/utils/styles'
import Icon from '../icon/icon.vue'
import LinkOverlay from '../link-overlay/link-overlay.vue'
import { useAlertStyle } from './alert.style'

const props = withDefaults(defineProps<AlertProps>(), {
  variant: 'soft',
  color: 'default',
  closeIcon: 'ri:close-line',
  externalIcon: 'ri:external-link-line',
})

const emits = defineEmits<AlertEmits>()
const delegated = reactivePick(props, 'as', 'asChild')
const forwarded = useForwardPropsEmits(delegated, emits)

const attrs = useAttrs()
const slots = useSlots()

const id = computed(() => useId(attrs.id as string | undefined, 'alert'))
const titleId = computed(() => (hasTitle.value ? `${id.value}-title` : undefined))
const descriptionId = computed(() => (hasDescription.value ? `${id.value}-desc` : undefined))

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

const resolvedColor = computed(() => {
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
      return props.color
  }
})

const isExternal = computed(
  () => props.to?.toString().startsWith('http') || props.to?.toString().startsWith('//'),
)

const hasIcon = computed(() => !!slots.icon || !!resolvedIcon.value)
const hasTitle = computed(() => !!slots.title || !!props.title)
const hasDescription = computed(() => !!slots.description || !!props.description)
const hasContent = computed(() => !!slots.content || hasTitle.value || hasDescription.value)
const hasActions = computed(() => !!slots.actions || !!isExternal.value)

const visible = ref(true)

const ui = computed(() =>
  useAlertStyle({
    variant: props.variant,
    color: resolvedColor.value,
  }),
)

function handleClose() {
  visible.value = false
  emits('close')
}
</script>

<template>
  <Presence :present="visible">
    <Primitive
      v-bind="forwarded"
      role="alert"
      :id="id"
      :aria-labelledby="titleId"
      :aria-describedby="descriptionId"
      :data-slot="$attrs['data-slot'] ?? 'alert'"
      :class="cn(ui.root(), props.ui?.root, props.class)"
    >
      <slot name="start" />

      <div :class="cn(ui.wrapper(), props.ui?.wrapper)">
        <slot>
          <slot v-if="hasIcon" name="icon">
            <Icon v-if="resolvedIcon" :name="resolvedIcon" :class="cn(ui.icon(), props.ui?.icon)" />
          </slot>

          <div v-if="hasContent" :class="cn(ui.content(), props.ui?.content)">
            <slot name="content">
              <h3 v-if="hasTitle" :id="titleId" :class="cn(ui.title(), props.ui?.title)">
                <slot name="title">{{ title }}</slot>
              </h3>
              <p
                v-if="hasDescription"
                :id="descriptionId"
                :class="cn(ui.description(), props.ui?.description)"
              >
                <slot name="description">{{ description }}</slot>
              </p>
            </slot>
          </div>

          <div v-if="hasActions" :class="cn(ui.actions(), props.ui?.actions)">
            <slot name="actions">
              <Icon
                v-if="isExternal"
                :name="externalIcon"
                :class="cn(ui.external(), props.ui?.external)"
              />
            </slot>
          </div>

          <Primitive
            v-if="dismissible"
            :as="!!$slots.close ? 'button' : 'div'"
            type="button"
            aria-label="Close"
            :class="cn(ui.close(), props.ui?.close)"
            @click="handleClose"
          >
            <slot name="close">
              <Icon :name="closeIcon" :class="cn(ui.closeIcon(), props.ui?.closeIcon)" />
            </slot>
          </Primitive>
        </slot>
      </div>

      <slot name="end" />

      <LinkOverlay v-if="!!to" :to="to" :target="target" :rel="rel" :as-child="!!$slots.overlay">
        <slot name="overlay" />
      </LinkOverlay>
    </Primitive>
  </Presence>
</template>
