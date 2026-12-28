<script lang="ts" setup>
import type { TabsNavItemProps } from './tabs-nav-item.props'
import { toBoolDataAttrValue, toBoolValue } from '~/utils/props'
import Icon from '../icon/icon.vue'
import Link from '../link/link.vue'
import { useTabsNavStyle } from './tabs-nav.style'

defineOptions({
  inheritAttrs: false,
})

const props = defineProps<TabsNavItemProps>()
const ui = useTabsNavStyle({})

function onClick(event: MouseEvent) {
  if (toBoolValue(props.disabled)) event.preventDefault()
}
</script>

<template>
  <Link
    unstyled
    :to="to"
    :tabindex="toBoolValue(disabled) ? -1 : undefined"
    :aria-current="toBoolValue(active) ? 'page' : undefined"
    :aria-disabled="toBoolValue(disabled) ? true : undefined"
    :data-active="toBoolDataAttrValue(active)"
    :data-disabled="toBoolDataAttrValue(disabled)"
    :class="props.class"
    @click="onClick"
  >
    <Icon v-if="!!icon" :name="icon" :class="ui.icon()" />
    <span v-if="!!label" :class="ui.label()">{{ label }}</span>
    <slot />
  </Link>
</template>
