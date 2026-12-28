<script lang="ts" setup>
import type { TabsEmits, TabsProps } from './tabs.props'
import { reactivePick } from '@vueuse/core'
import { AnimatePresence, Motion } from 'motion-v'
import { TabsRoot, TabsList, TabsIndicator, useForwardPropsEmits, TabsTrigger } from 'reka-ui'
import { computed, toRef, useSlots } from 'vue'
import { getChildrenSlots, toBoolValue } from '~/utils/props'
import { cn } from '~/utils/styles'
import Icon from '../icon/icon.vue'
import { useTabsStyle } from './tabs.style'

const props = withDefaults(defineProps<TabsProps>(), {
  variant: 'capsule',
  side: 'top',
  radius: 'md',
  size: 'md',
  animate: true,
})

const emits = defineEmits<TabsEmits>()
const delegated = reactivePick(
  props,
  'activationMode',
  'as',
  'asChild',
  'defaultValue',
  'dir',
  'modelValue',
  'orientation',
  'unmountOnHide',
)
const forwarded = useForwardPropsEmits(delegated, emits)

const listProps = toRef(() => props.list)
const triggerProps = toRef(() => props.trigger)
const indicatorProps = toRef(() => props.indicator)

const orientation = computed(() =>
  props.side === 'top' || props.side === 'bottom' ? 'horizontal' : 'vertical',
)

const slots = useSlots()
const tabs = computed(() => getChildrenSlots(slots.default?.()))

const defaultValue = computed(
  () => props.defaultValue || tabs.value.find((c) => toBoolValue(c.props?.active))?.props?.value,
)

const animated = computed(() => toBoolValue(props.animate))

const morph = computed(() => {
  const horizontal = props.side === 'top' || props.side === 'bottom'
  const offset = horizontal ? { x: -12 } : { y: -12 }

  return {
    initial: { opacity: 0, ...offset },
    animate: { opacity: 1, x: 0, y: 0 },
    exit: { opacity: 0, ...offset },
    transition: { duration: 0.2, ease: 'easeInOut' },
  }
})

const ui = computed(() =>
  useTabsStyle({
    variant: props.variant,
    side: props.side,
    radius: props.radius,
    size: props.size,
    animate: toBoolValue(props.animate),
  }),
)
</script>

<template>
  <TabsRoot
    v-bind="forwarded"
    v-slot="{ modelValue }"
    :data-slot="$attrs['data-slot'] ?? 'tabs'"
    :default-value="defaultValue"
    :orientation="orientation"
    :class="cn(ui.root(), props.ui?.root, props.class)"
  >
    <div v-if="side === 'top' || side === 'left'" :class="cn(ui.wrapper(), props.ui?.wrapper)">
      <TabsList v-bind="listProps" :class="cn(ui.list(), props.ui?.list)">
        <TabsIndicator v-bind="indicatorProps" :class="cn(ui.indicator(), props.ui?.indicator)" />
        <template v-for="(tab, index) in tabs" :key="index">
          <TabsTrigger
            v-bind="triggerProps"
            :value="tab.props?.value"
            :disabled="tab.props?.disabled"
            :class="cn(ui.trigger(), props.ui?.trigger)"
          >
            <Icon
              v-if="!!tab.props?.icon"
              :name="tab.props?.icon"
              :class="cn(ui.icon(), props.ui?.icon)"
            />
            <span v-if="!!tab.props?.label" :class="cn(ui.label(), props.ui?.label)">{{
              tab.props?.label
            }}</span>
            <slot name="trigger-end" v-bind="tab.props" />
          </TabsTrigger>
        </template>
      </TabsList>

      <div v-if="!!$slots.actions" :class="cn(ui.actions(), props.ui?.actions)">
        <slot name="actions" />
      </div>
    </div>

    <AnimatePresence v-if="animated" mode="wait">
      <Motion
        v-for="tab in tabs.filter((item) => item.props?.value === modelValue)"
        :key="String(tab.props?.value)"
        v-bind="morph"
        :class="cn(ui.content(), props.ui?.content)"
      >
        <component :is="tab" force-mount />
      </Motion>
    </AnimatePresence>

    <template v-else>
      <component
        :is="tab"
        v-for="tab in tabs"
        :key="tab.props?.value"
        :class="cn(ui.content(), props.ui?.content)"
      />
    </template>

    <div v-if="side === 'bottom' || side === 'right'" :class="cn(ui.wrapper(), props.ui?.wrapper)">
      <TabsList v-bind="listProps" :class="cn(ui.list(), props.ui?.list)">
        <TabsIndicator v-bind="indicatorProps" :class="cn(ui.indicator(), props.ui?.indicator)" />
        <template v-for="(tab, index) in tabs" :key="index">
          <TabsTrigger
            v-bind="triggerProps"
            :value="tab.props?.value"
            :disabled="tab.props?.disabled"
            :class="cn(ui.trigger(), props.ui?.trigger)"
          >
            <Icon
              v-if="!!tab.props?.icon"
              :name="tab.props?.icon"
              :class="cn(ui.icon(), props.ui?.icon)"
            />
            <span v-if="!!tab.props?.label" :class="cn(ui.label(), props.ui?.label)">{{
              tab.props?.label
            }}</span>
            <slot name="trigger-end" v-bind="tab.props" />
          </TabsTrigger>
        </template>
      </TabsList>

      <div v-if="!!$slots.actions" :class="cn(ui.actions(), props.ui?.actions)">
        <slot name="actions" />
      </div>
    </div>
  </TabsRoot>
</template>
