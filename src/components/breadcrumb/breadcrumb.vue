<script lang="ts" setup>
import type { BreadcrumbItem, BreadcrumbProps } from './breadcrumb.props'
import { Primitive } from 'reka-ui'
import { computed } from 'vue'
import { toBoolDataAttrValue } from '~/utils/props'
import { cn } from '~/utils/styles'
import Icon from '../icon/icon.vue'
import Link from '../link/link.vue'
import { useBreadcrumbStyle } from './breadcrumb.style'

const props = withDefaults(defineProps<BreadcrumbProps>(), { separator: '/' })

const uniqueItems = computed(() => {
  const items: BreadcrumbItem[] = []
  for (const item of props.items) {
    if (items.every((i) => i.label !== item.label)) {
      items.push(item)
    }
  }
  return items
})

const ui = useBreadcrumbStyle()

function isActive(index: number) {
  return index === uniqueItems.value.length - 1
}
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    :data-slot="$attrs['data-slot'] ?? 'breadcrumb'"
    :class="cn(ui.root(), props.ui?.root, props.class)"
  >
    <slot name="start" />
    <ul :class="cn(ui.list(), props.ui?.list)">
      <template v-for="(item, index) in uniqueItems" :key="index">
        <li
          :data-active="toBoolDataAttrValue(isActive(index))"
          :class="cn(ui.item({ active: isActive(index) }), props.ui?.item)"
        >
          <slot :item="item" :index="index" :active="isActive(index)">
            <Primitive
              :as="item.to ? Link : 'span'"
              v-bind="item.to ? linkProps : undefined"
              data-slot="breadcrumb-item"
              :to="item.to"
            >
              <Icon
                v-if="item.icon"
                :name="item.icon"
                :class="cn(ui.icon({ active: isActive(index) }), props.ui?.icon)"
              />
              {{ item.label }}
            </Primitive>
          </slot>

          <slot v-if="index < uniqueItems.length - 1" name="separator">
            <Icon
              v-if="separatorIcon"
              :name="separatorIcon"
              :class="cn(ui.separator(), props.ui?.separator)"
            />
            <span v-else :class="cn(ui.separator(), props.ui?.separator)">{{ separator }}</span>
          </slot>
        </li>
      </template>
    </ul>
    <slot name="end" />
  </Primitive>
</template>
