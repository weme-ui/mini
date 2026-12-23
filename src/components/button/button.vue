<script lang="ts" setup>
import type { ButtonProps } from './button.props'
import { reactivePick, useMousePressed } from '@vueuse/core'
import { Primitive } from 'reka-ui'
import { computed, useTemplateRef } from 'vue'
import { toBoolValue } from '~/utils/props'
import { cn } from '~/utils/styles'
import Icon from '../icon/icon.vue'
import { useButtonStyle } from './button.style'

const props = withDefaults(defineProps<ButtonProps>(), {
  as: 'button',
  type: 'button',
  variant: 'solid',
  color: 'default',
  size: 'md',
  loadingIcon: 'ri:loader-line',
  scalable: true,
})

const delegated = reactivePick(props, 'as', 'asChild', 'type', 'disabled')
const buttonRef = useTemplateRef<HTMLButtonElement>('buttonRef')
const { pressed } = useMousePressed({ target: buttonRef })

const ui = computed(() =>
  useButtonStyle({
    variant: props.variant,
    color: props.color,
    size: props.size,
    scalable: toBoolValue(props.scalable),
    loading: toBoolValue(props.loading),
    disabled: toBoolValue(props.disabled),
    square: toBoolValue(props.square),
  }),
)
</script>

<template>
  <Primitive
    ref="buttonRef"
    v-bind="delegated"
    :aria-busy="!!loading"
    :aria-pressed="pressed"
    :aria-label="label"
    :tabindex="tabIndex ?? 0"
    :class="cn(ui.root(), props.ui?.root, props.class)"
  >
    <template v-if="!!loading">
      <slot name="loading-icon">
        <Icon :name="loadingIcon" :class="cn(ui.icon(), props.ui?.icon)" />
      </slot>
      <template v-if="!!loadingLabel || !!label">
        <slot name="loading-label">
          {{ loadingLabel ?? label }}
        </slot>
      </template>
    </template>

    <template v-else>
      <slot v-if="!!$slots.icon || !!icon" name="icon">
        <Icon v-if="!!icon" :name="icon" :class="cn(ui.icon(), props.ui?.icon)" />
      </slot>
      <template v-if="!!!$slots.label && !!label">
        <slot name="label">
          {{ label }}
        </slot>
      </template>
    </template>

    <slot />
  </Primitive>
</template>
