<script lang="ts" setup>
import type { IconTileProps } from './icon-tile.props'
import { Primitive } from 'reka-ui'
import { computed } from 'vue'
import { cn } from '~/utils/styles'
import Icon from '../icon/icon.vue'
import { useIconTileStyle } from './icon-tile.style'

const props = withDefaults(defineProps<IconTileProps>(), {
  as: 'span',
  variant: 'solid',
  color: 'default',
  size: 'md',
})

const ui = computed(() =>
  useIconTileStyle({
    variant: props.variant,
    color: props.color,
    size: props.size,
  }),
)
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    :data-slot="$attrs['data-slot'] ?? 'icon-tile'"
    aria-hidden="true"
    :class="cn(ui.root(), props.ui?.root, props.class)"
  >
    <slot>
      <Icon v-if="icon" :name="icon" :class="cn(ui.icon(), props.ui?.icon)" />
    </slot>
  </Primitive>
</template>
