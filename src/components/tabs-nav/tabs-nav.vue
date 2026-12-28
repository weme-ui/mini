<script lang="ts" setup>
import type { TabsNavProps } from './tabs-nav.props'
import { useResizeObserver } from '@vueuse/core'
import { computed, onMounted, onUpdated, ref, useSlots } from 'vue'
import { getChildrenSlots } from '~/utils/props'
import { cn } from '~/utils/styles'
import { useTabsNavStyle } from './tabs-nav.style'

const props = withDefaults(defineProps<TabsNavProps>(), {
  variant: 'capsule',
  orientation: 'horizontal',
  radius: 'md',
  size: 'md',
})

const slots = useSlots()
const items = computed(() => getChildrenSlots(slots.default?.()))

const listRef = ref<HTMLElement>()
const indicatorSize = ref<number>()
const indicatorPosition = ref<number>()

const side = computed(() => (props.orientation === 'vertical' ? 'left' : 'top'))

const ui = computed(() =>
  useTabsNavStyle({
    variant: props.variant,
    side: side.value,
    radius: props.radius,
    size: props.size,
  }),
)

const horizontal = computed(() => props.orientation !== 'vertical')

function updateIndicator() {
  const list = listRef.value
  const active = list?.querySelector<HTMLElement>('[data-active]')
  if (!active) {
    indicatorSize.value = undefined
    indicatorPosition.value = undefined
    return
  }

  indicatorSize.value = horizontal.value ? active.offsetWidth : active.offsetHeight
  indicatorPosition.value = horizontal.value ? active.offsetLeft : active.offsetTop
}

onMounted(() => {
  updateIndicator()
})

onUpdated(() => {
  updateIndicator()
})

useResizeObserver(listRef, () => {
  updateIndicator()
})
</script>

<template>
  <nav
    :data-slot="$attrs['data-slot'] ?? 'tabs-nav'"
    :class="cn(ui.root(), props.ui?.root, props.class)"
  >
    <div :class="cn(ui.wrapper(), props.ui?.wrapper)">
      <div ref="listRef" :class="cn(ui.list(), props.ui?.list)">
        <div
          v-if="indicatorSize != null && indicatorPosition != null"
          :class="cn(ui.indicator(), props.ui?.indicator)"
          :style="{
            '--reka-tabs-indicator-size': `${indicatorSize}px`,
            '--reka-tabs-indicator-position': `${indicatorPosition}px`,
          }"
        />
        <template v-for="(item, index) in items" :key="index">
          <component :is="item" :class="cn(ui.trigger(), props.ui?.trigger)">
            <slot name="trigger-end" v-bind="item.props ?? {}" />
          </component>
        </template>
      </div>

      <div v-if="!!$slots.actions" :class="cn(ui.actions(), props.ui?.actions)">
        <slot name="actions" />
      </div>
    </div>
  </nav>
</template>
