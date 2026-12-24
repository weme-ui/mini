<script lang="ts" setup>
import type { LinkOverlayProps } from './link-overlay.props'
import { Primitive } from 'reka-ui'
import { cn } from '~/utils/styles'
import { useLinkOverlayStyle } from './link-overlay.style'

const props = withDefaults(defineProps<LinkOverlayProps>(), { as: 'a' })
const base = useLinkOverlayStyle()
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    :data-slot="$attrs['data-slot'] ?? 'link-overlay'"
    :class="cn(base, props.class)"
  >
    <slot />
  </Primitive>
</template>
