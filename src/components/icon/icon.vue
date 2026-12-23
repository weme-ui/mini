<script lang="ts" setup>
import type { IconProps } from './icon.props'
import { Icon } from '@iconify/vue'
import { reactiveOmit } from '@vueuse/core'
import { cn } from '~/utils/styles'

const props = defineProps<IconProps>()
const delegated = reactiveOmit(props, 'name', 'class')
</script>

<template>
  <Icon
    v-bind="delegated"
    :data-slot="$attrs['data-slot'] || 'icon'"
    :icon="name ?? icon"
    :class="cn('outline-none shrink-0 pointer-events-none', props.class)"
  />
</template>
