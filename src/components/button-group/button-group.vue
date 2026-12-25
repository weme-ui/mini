<script lang="ts" setup>
import type { ButtonGroupEmits, ButtonGroupProps } from './button-group.props'
import { reactivePick } from '@vueuse/core'
import { RovingFocusGroup, RovingFocusItem, useForwardPropsEmits } from 'reka-ui'
import { computed, useSlots } from 'vue'
import { getChildrenSlots, toBoolValue } from '~/utils/props'
import { cn } from '~/utils/styles'
import { useButtonGroupStyle } from './button-group.style'

const props = withDefaults(defineProps<ButtonGroupProps>(), {
  variant: 'outline',
  color: 'default',
  size: 'md',
  orientation: 'horizontal',
  gap: 'md',
})
const emits = defineEmits<ButtonGroupEmits>()
const delegated = reactivePick(
  props,
  'as',
  'asChild',
  'currentTabStopId',
  'defaultCurrentTabStopId',
  'dir',
  'loop',
  'orientation',
  'preventScrollOnEntryFocus',
)
const forwarded = useForwardPropsEmits(delegated, emits)

const slots = useSlots()
const children = computed(() => getChildrenSlots(slots.default?.()))

const ui = computed(() =>
  useButtonGroupStyle({
    orientation: props.orientation,
    gap: props.gap,
    separator: toBoolValue(props.separator),
    disabled: toBoolValue(props.disabled),
  }),
)
</script>

<template>
  <RovingFocusGroup
    v-bind="forwarded"
    role="group"
    :data-slot="$attrs['data-slot'] ?? 'button-group'"
    :aria-orientation="orientation"
    :aria-disabled="toBoolValue(disabled)"
    :class="cn(ui.root(), props.ui?.root, props.class)"
  >
    <template v-for="(child, index) in children" :key="index">
      <RovingFocusItem :focusable="!disabled && !child.props?.disabled" as-child>
        <component
          :is="child"
          :data-order="index === 0 ? 'first' : index === children.length - 1 ? 'last' : 'between'"
          :size="size"
          :variant="child.props?.variant ?? variant"
          :color="child.props?.color ?? color"
          :disabled="child.props?.disabled ?? disabled"
          :scalable="gap !== 'none'"
          :class="cn(ui.button(), props.ui?.button)"
        />
      </RovingFocusItem>

      <template v-if="separator && index < children.length - 1">
        <div :class="cn(ui.separator(), props.ui?.separator)" />
      </template>
    </template>
  </RovingFocusGroup>
</template>
