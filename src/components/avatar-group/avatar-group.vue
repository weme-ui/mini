<script lang="ts" setup>
import type { AvatarGroupProps } from './avatar-group.props'
import { Primitive } from 'reka-ui'
import { computed, useSlots } from 'vue'
import { getChildrenSlots } from '~/utils/props'
import { cn } from '~/utils/styles'
import Avatar from '../avatar/avatar.vue'
import { useAvatarGroupStyle } from './avatar-group.style'

const props = withDefaults(defineProps<AvatarGroupProps>(), {
  size: 'md',
})

const slots = useSlots()
const items = computed(() => getChildrenSlots(slots.default?.()) ?? [])
const children = computed(() => items.value.slice(0, props.max || items.value.length))
const remaining = computed(() => (items.value ? items.value.length - children.value.length : 0))

const ui = computed(() =>
  useAvatarGroupStyle({
    size: props.size,
  }),
)
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    role="group"
    :data-slot="$attrs['data-slot'] ?? 'avatar-group'"
    :class="cn(ui.root(), props.ui?.root, props.class)"
  >
    <template v-if="remaining > 0">
      <Avatar
        :color="color"
        :size="size"
        :cross-origin="crossOrigin"
        :referrer-policy="referrerPolicy"
        :delay-ms="delayMs"
        :class="cn(ui.avatar(), props.ui?.avatar)"
      >
        <template #fallback>+{{ remaining }}</template>
      </Avatar>
    </template>

    <template v-for="(child, index) in children" :key="index">
      <component
        :is="child"
        v-bind="child"
        :color="child.props?.color || props.color"
        :size="child.props?.size || props.size"
        :icon="child.props?.icon || props.icon"
        :cross-origin="child.props?.crossOrigin || props.crossOrigin"
        :referrer-policy="child.props?.referrerPolicy || props.referrerPolicy"
        :delay-ms="child.props?.delayMs || props.delayMs"
        :class="cn(ui.avatar(), props.ui?.avatar, child.props?.class)"
      />
    </template>
  </Primitive>
</template>
