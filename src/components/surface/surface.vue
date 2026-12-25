<script lang="ts" setup>
import type { SurfaceProps } from './surface.props'
import { Primitive } from 'reka-ui'
import { computed } from 'vue'
import { cn } from '~/utils/styles'
import { useSurfaceStyle } from './surface.style'

const props = withDefaults(defineProps<SurfaceProps>(), {
  variant: 'default',
})

const base = computed(() =>
  useSurfaceStyle({
    variant: props.variant,
  }),
)
</script>

<template>
  <Primitive :as="as" :as-child="asChild" :class="cn(base, props.class)">
    <slot />
  </Primitive>
</template>
