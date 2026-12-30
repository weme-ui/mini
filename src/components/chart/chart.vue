<script lang="ts" setup generic="D">
import type { ChartProps } from './chart.props'
import { VisXYContainer, VisSingleContainer } from '@unovis/vue'
import { computed } from 'vue'

const props = withDefaults(defineProps<ChartProps<D>>(), { type: 'xy' })
const delegated = computed(() =>
  Object.fromEntries(
    Object.entries(props).filter(([key, value]) => key !== 'type' && value !== undefined),
  ),
)

const Container = computed(() => (props.type === 'xy' ? VisXYContainer : VisSingleContainer))
</script>

<template>
  <Container v-bind="delegated">
    <slot />
  </Container>
</template>
