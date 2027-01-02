<script lang="ts" setup>
import type { BadgeProps } from './badge.props'
import { useMousePressed } from '@vueuse/core'
import { Primitive } from 'reka-ui'
import { computed, useSlots, useTemplateRef } from 'vue'
import { cn } from '~/utils/styles'
import Icon from '../icon/icon.vue'
import LinkOverlay from '../link-overlay/link-overlay.vue'
import { useBadgeStyle } from './badge.style'

const props = withDefaults(defineProps<BadgeProps>(), {
  as: 'span',
  variant: 'solid',
  color: 'default',
  size: 'md',
})

const badgeRef = useTemplateRef<HTMLSpanElement>('badgeRef')
const { pressed } = useMousePressed({ target: badgeRef })

const slots = useSlots()

const iconOnly = computed(
  () => (!!slots.icon?.() || !!props.icon) && !(!!props.label || !!slots.default?.()),
)
const clickable = computed(() => !!props.clickable || !!props.to)

const ui = computed(() =>
  useBadgeStyle({
    variant: props.variant,
    color: props.color,
    size: props.size,
    iconOnly: iconOnly.value,
    clickable: clickable.value,
  }),
)
</script>

<template>
  <Primitive
    ref="badgeRef"
    :as="as"
    :as-child="asChild"
    :aria-label="label"
    :aria-hidden="iconOnly"
    :aria-pressed="pressed"
    :tabindex="tabIndex ?? 0"
    :data-slot="$attrs['data-slot'] ?? 'badge'"
    :class="cn(ui.root(), props.ui?.root, props.class)"
  >
    <slot>
      <slot v-if="!!slots.icon || !!icon" name="icon">
        <Icon v-if="!!icon" :name="icon" :class="cn(ui.icon(), props.ui?.icon)" />
      </slot>
      {{ label }}
    </slot>

    <LinkOverlay v-if="!!to" :to="to" :target="target" :rel="rel" class="absolute" />
  </Primitive>
</template>
