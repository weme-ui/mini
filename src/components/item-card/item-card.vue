<script lang="ts" setup>
import type { IconTileProps } from '../icon-tile/icon-tile.props'
import type { ItemCardProps } from './item-card.props'
import { Primitive, useId } from 'reka-ui'
import { computed, useAttrs, useSlots } from 'vue'
import { cn } from '~/utils/styles'
import IconTile from '../icon-tile/icon-tile.vue'
import LinkOverlay from '../link-overlay/link-overlay.vue'
import { useItemCardStyle } from './item-card.style'

const props = withDefaults(defineProps<ItemCardProps>(), {
  variant: 'default',
})

const slots = useSlots()

const hasTitle = computed(() => !!slots.title || !!props.title)
const hasDescription = computed(() => !!slots.description || !!props.description)

const attrs = useAttrs()

const id = computed(() => useId(attrs.id as string | undefined, 'item-card'))
const titleId = computed(() => (hasTitle.value ? `${id.value}-title` : undefined))
const descriptionId = computed(() => (hasDescription.value ? `${id.value}-desc` : undefined))

const resolvedIcon = computed(() => {
  if (typeof props.icon === 'string') {
    return {
      icon: props.icon,
      variant: 'soft',
      size: 'md',
    } as IconTileProps
  }

  return props.icon
})

const ui = computed(() =>
  useItemCardStyle({
    variant: props.variant,
  }),
)
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    :id="id"
    :aria-labelledby="titleId"
    :aria-describedby="descriptionId"
    :data-slot="$attrs['data-slot'] ?? 'item-card'"
    :class="cn(ui.root(), props.ui?.root, props.class)"
  >
    <slot v-if="!!$slots.media || !!icon" name="media">
      <IconTile
        v-if="!!resolvedIcon"
        v-bind="resolvedIcon"
        :class="cn(ui.media(), props.ui?.media)"
      />
    </slot>

    <div :class="cn(ui.content(), props.ui?.content)">
      <slot>
        <h3 v-if="!!$slots.title || !!title" :id="titleId" :class="cn(ui.title(), props.ui?.title)">
          <slot name="title">{{ title }}</slot>
        </h3>
        <p
          v-if="!!$slots.description || !!description"
          :id="descriptionId"
          :class="cn(ui.description(), props.ui?.description)"
        >
          <slot name="description">{{ description }}</slot>
        </p>
      </slot>
    </div>

    <div v-if="!!$slots.action" :class="cn(ui.action(), props.ui?.action)">
      <slot name="action" />
    </div>

    <LinkOverlay v-if="!!to" :to="to" :target="target" :rel="rel" :as-child="!!$slots.overlay">
      <slot name="overlay" />
    </LinkOverlay>
  </Primitive>
</template>
