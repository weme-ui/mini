<script lang="ts" setup>
import type { TooltipContentProps } from 'reka-ui'
import type { TooltipEmits, TooltipProps } from './tooltip.props'
import { reactivePick } from '@vueuse/core'
import defu from 'defu'
import {
  TooltipRoot,
  TooltipTrigger,
  TooltipPortal,
  TooltipContent,
  TooltipArrow,
  useForwardPropsEmits,
} from 'reka-ui'
import { computed, toRef } from 'vue'
import { toBoolValue } from '~/utils/props'
import { cn } from '~/utils/styles'
import Icon from '../icon/icon.vue'
import { useTooltipStyle } from './tooltip.style'

const props = withDefaults(defineProps<TooltipProps>(), {
  side: 'top',
  delayDuration: 20,
  loadingIcon: 'ri:loader-line',
  arrow: true,
})

const emits = defineEmits<TooltipEmits>()
const delegated = reactivePick(
  props,
  'defaultOpen',
  'delayDuration',
  'disableClosingTrigger',
  'disabled',
  'disableHoverableContent',
  'ignoreNonKeyboardFocus',
  'open',
)
const forwarded = useForwardPropsEmits(delegated, emits)

const side = computed(() => {
  if (props.side.includes('-')) {
    return props.side.split('-')[0] as TooltipContentProps['side']
  }
  return props.side as TooltipContentProps['side']
})

const align = computed(() => {
  if (props.side.includes('-')) {
    return props.side.split('-')[1] === 'left' ? 'start' : 'end'
  }
  return 'center'
})

const portalProps = toRef(() => props.portal)
const contentProps = toRef(
  () =>
    defu(props.content, {
      side: side.value,
      align: align.value,
      sideOffset: 6,
      collisionPadding: 6,
    }) as TooltipContentProps,
)

const ui = computed(() =>
  useTooltipStyle({
    loading: toBoolValue(props.loading),
  }),
)
</script>

<template>
  <TooltipRoot v-bind="forwarded" v-slot="{ open }">
    <TooltipTrigger
      :reference="reference"
      :as-child="asChild"
      :class="cn(ui.base(), props.ui?.base, props.class)"
    >
      <slot :open="open" />
    </TooltipTrigger>

    <TooltipPortal v-bind="portalProps">
      <TooltipContent
        v-bind="{ ...contentProps, ...$attrs }"
        :side="side"
        :align="align"
        :class="cn(ui.content(), props.ui?.content)"
      >
        <Icon v-if="loading" :name="loadingIcon" :class="cn(ui.icon(), props.ui?.icon)" />
        <Icon v-else-if="icon" :name="icon" :class="cn(ui.icon(), props.ui?.icon)" />

        <slot name="content">
          {{ content }}
        </slot>

        <TooltipArrow
          v-if="arrow !== false"
          v-bind="typeof arrow === 'object' ? arrow : {}"
          :class="cn(ui.arrow(), props.ui?.arrow)"
        />
      </TooltipContent>
    </TooltipPortal>
  </TooltipRoot>
</template>
