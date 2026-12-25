<script lang="ts" setup>
import type { LinkProps } from './link.props'
import { reactivePick } from '@vueuse/core'
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { toBoolValue } from '~/utils/props'
import { cn } from '~/utils/styles'
import { useLinkStyle } from './link.style'

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<LinkProps>(), {
  variant: 'default',
  color: 'default',
  unstyled: false,
})

const delegated = reactivePick(
  props,
  'activeClass',
  'ariaCurrentValue',
  'exactActiveClass',
  'replace',
  'to',
  'viewTransition',
)

const isExternal = computed(
  () => typeof props.to === 'string' && (props.to.startsWith('http') || props.to.startsWith('://')),
)

const base = computed(() =>
  useLinkStyle({
    variant: props.variant,
    color: props.color,
    unstyled: toBoolValue(props.unstyled),
  }),
)
</script>

<template>
  <RouterLink v-slot="{ href, navigate }" v-bind="delegated" custom>
    <a
      v-bind="$attrs"
      :class="cn(base, props.class)"
      :href="isExternal ? String(to) : href"
      @click="(e) => (isExternal ? undefined : navigate(e))"
    >
      <slot>{{ label }}</slot>
    </a>
  </RouterLink>
</template>
