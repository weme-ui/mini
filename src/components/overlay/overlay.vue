<script lang="ts" setup>
import type { OverlayProps } from './overlay.props'
import { Motion } from 'motion-v'
import { cn } from '~/utils/styles'
import { useOverlayStyle } from './overlay.style'

const props = defineProps<OverlayProps>()
const base = useOverlayStyle()

const morph = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.2, ease: 'easeInOut' },
}
</script>

<template>
  <Motion v-bind="morph" :class="cn(base, props.class)">
    <slot />
  </Motion>
</template>
