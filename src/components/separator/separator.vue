<script lang="ts" setup>
import type { SeparatorProps } from './separator.props'
import { reactivePick } from '@vueuse/core'
import { Separator } from 'reka-ui'
import { computed } from 'vue'
import { cn } from '~/utils/styles'
import { useSeparatorStyle } from './separator.style'

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<SeparatorProps>(), {
  variant: 'solid',
  color: 'default',
  orientation: 'horizontal',
  labelPosition: 'center',
})
const delegated = reactivePick(props, 'as', 'decorative', 'orientation')

const position = computed(() =>
  props.labelPosition !== 'none'
    ? props.label
      ? props.labelPosition
      : 'none'
    : props.labelPosition,
)

const ui = computed(() =>
  useSeparatorStyle({
    variant: props.variant,
    color: props.color,
    orientation: props.orientation,
    labelPosition: position.value,
  }),
)
</script>

<template>
  <div
    v-if="!!label"
    v-bind="$attrs"
    role="separator"
    :data-slot="$attrs['data-slot'] ?? 'separator'"
    :aria-label="label"
    :class="cn(ui.root(), props.ui?.root, props.class)"
  >
    <Separator
      v-if="position !== 'start'"
      v-bind="delegated"
      :class="cn(ui.line({ labelPosition: 'end' }), props.ui?.line)"
      decorative
    />

    <span :class="cn(ui.label(), props.ui?.label)">
      <slot>{{ label }}</slot>
    </span>

    <Separator
      v-if="position !== 'end'"
      v-bind="delegated"
      :class="cn(ui.line({ labelPosition: 'start' }), props.ui?.line)"
      decorative
    />
  </div>

  <Separator
    v-else
    v-bind="{ ...delegated, ...$attrs }"
    role="separator"
    :data-slot="$attrs['data-slot'] ?? 'separator'"
    :class="cn(ui.line(), props.ui?.line, props.class)"
  />
</template>
