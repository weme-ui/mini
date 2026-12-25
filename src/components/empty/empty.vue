<script lang="ts" setup>
import type { IconTileProps } from '../icon-tile/icon-tile.props'
import type { EmptyProps } from './empty.props'
import { Primitive } from 'reka-ui'
import { computed } from 'vue'
import { cn } from '~/utils/styles'
import IconTile from '../icon-tile/icon-tile.vue'
import { useEmptyStyle } from './empty.style'

const props = withDefaults(defineProps<EmptyProps>(), {
  size: 'md',
})

const iconSize = computed(() => (props.size === 'sm' ? 'md' : props.size === 'md' ? 'lg' : 'xl'))

const iconProps = computed((): IconTileProps => {
  if (typeof props.icon === 'string') {
    return {
      variant: 'frame',
      icon: props.icon,
      size: iconSize.value,
      class: 'rounded-full',
    }
  }
  return props.icon as IconTileProps
})

const ui = computed(() =>
  useEmptyStyle({
    size: props.size,
  }),
)
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    :data-slot="$attrs['data-slot'] ?? 'empty'"
    :class="cn(ui.root(), props.ui?.root, props.class)"
  >
    <div :class="cn(ui.header(), props.ui?.header)">
      <div v-if="!!$slots.media || !!icon" :class="cn(ui.media(), props.ui?.media)">
        <slot name="media">
          <IconTile v-if="!!icon" v-bind="iconProps" />
        </slot>
      </div>
      <h3 v-if="!!$slots.title || !!title" :class="cn(ui.title(), props.ui?.title)">
        <slot name="title">{{ title }}</slot>
      </h3>
      <p
        v-if="!!$slots.description || !!description"
        :class="cn(ui.description(), props.ui?.description)"
      >
        <slot name="description">{{ description }}</slot>
      </p>
    </div>
    <div v-if="!!$slots.default" :class="cn(ui.content(), props.ui?.content)">
      <slot />
    </div>
  </Primitive>
</template>
