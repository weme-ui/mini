<script lang="ts" setup>
import type { ItemCardGroupProps } from './item-card-group.props'
import { Primitive } from 'reka-ui'
import { computed, useSlots } from 'vue'
import { getChildrenSlots } from '~/utils/props'
import { cn } from '~/utils/styles'
import { useItemCardGroupStyle } from './item-card-group.style'

const props = withDefaults(defineProps<ItemCardGroupProps>(), {
  variant: 'list',
})

const slots = useSlots()
const children = computed(() => getChildrenSlots(slots.default?.()) ?? [])
const hasTitle = computed(() => !!slots.title || !!props.title)
const hasDescription = computed(() => !!slots.description || !!props.description)

const ui = computed(() =>
  useItemCardGroupStyle({
    variant: props.variant,
  }),
)
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    :data-slot="$attrs['data-slot'] ?? 'item-card-group'"
    :class="cn(ui.root(), props.ui?.root, props.class)"
  >
    <div v-if="hasTitle || hasDescription" :class="cn(ui.header(), props.ui?.header)">
      <slot name="header">
        <h2 v-if="hasTitle" :class="cn(ui.title(), props.ui?.title)">
          <slot name="title">{{ props.title }}</slot>
        </h2>
        <p v-if="hasDescription" :class="cn(ui.description(), props.ui?.description)">
          <slot name="description">{{ props.description }}</slot>
        </p>
      </slot>
    </div>

    <ul :class="cn(ui.list(), props.ui?.list)">
      <template v-for="(child, index) in children" :key="index">
        <component
          :is="child"
          :ui="{ media: cn(ui.itemMedia(), props.ui?.itemMedia) }"
          :class="cn(ui.item({ clickable: child.props?.to !== undefined }), props.ui?.item)"
          variant="ghost"
          as="li"
        />
      </template>
    </ul>
  </Primitive>
</template>
