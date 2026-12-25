<script lang="ts" setup>
import type { SkeletonProps } from './skeleton.props'
import { Primitive } from 'reka-ui'
import { computed } from 'vue'
import { cn } from '~/utils/styles'
import { useSkeletonStyle } from './skeleton.style'

const props = withDefaults(defineProps<SkeletonProps>(), {
  variant: 'rect',
  visible: true,
})

const base = computed(() =>
  useSkeletonStyle({
    variant: props.variant,
  }),
)
</script>

<template>
  <Primitive :as="as" :class="cn(base, props.class)" />
</template>
