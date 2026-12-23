<script lang="ts" setup>
import type { IconStackProps } from './icon-stack.props'
import { Primitive } from 'reka-ui'
import { computed } from 'vue'
import { cn } from '~/utils/styles'
import Icon from '../icon/icon.vue'
import IconStackLayer from './icon-stack-layer.vue'
import { useIconStackStyle } from './icon-stack.style'

const props = withDefaults(defineProps<IconStackProps>(), {
  size: 'md',
  contentX: '71%',
  contentY: '58%',
})

const ui = computed(() =>
  useIconStackStyle({
    color: props.color,
    size: props.size,
  }),
)
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    role="img"
    :data-slot="$attrs['data-slot'] ?? 'icon-stack'"
    :class="cn(ui.root(), props.ui?.root, props.class)"
    :style="{
      '--content-x': contentX,
      '--content-y': contentY,
    }"
  >
    <svg
      aria-hidden="true"
      viewBox="0 0 72 81"
      fill="none"
      :class="cn(ui.layer(), props.ui?.layer)"
    >
      <ellipse
        cx="36"
        cy="76"
        rx="30"
        ry="7"
        fill="currentColor"
        fill-opacity="0.055"
        :class="cn(ui.ellipse(), props.ui?.ellipse)"
      />
      <IconStackLayer :opacity="0.4" />
      <IconStackLayer :opacity="0.6" :x="13.65" :y="6.04" />
      <IconStackLayer :opacity="0.8" :x="27.3" :y="12.08" :active="true" />
    </svg>

    <div :class="cn(ui.wrapper(), props.ui?.wrapper)">
      <slot>
        <Icon v-if="icon" :name="icon" :class="cn(ui.icon(), props.ui?.icon)" />
      </slot>
    </div>
  </Primitive>
</template>
