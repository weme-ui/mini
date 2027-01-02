<script lang="ts" setup>
import type { AvatarEmits, AvatarProps } from './avatar.props'
import { reactivePick } from '@vueuse/core'
import { AvatarFallback, AvatarImage, AvatarRoot, useForwardPropsEmits } from 'reka-ui'
import { computed } from 'vue'
import { cn } from '~/utils/styles'
import Icon from '../icon/icon.vue'
import { useAvatarStyle } from './avatar.style'

const props = withDefaults(defineProps<AvatarProps>(), {
  color: 'default',
  size: 'md',
  icon: 'ri:user-line',
})

const emits = defineEmits<AvatarEmits>()
const image = reactivePick(props, 'src', 'crossOrigin', 'referrerPolicy')
const forwarded = useForwardPropsEmits(image, emits)

const ui = computed(() =>
  useAvatarStyle({
    color: props.color,
    size: props.size,
  }),
)
</script>

<template>
  <AvatarRoot
    :as="as"
    :as-child="asChild"
    :data-slot="$attrs['data-slot'] ?? 'avatar'"
    :class="cn(ui.root(), props.ui?.root, props.class)"
  >
    <AvatarImage
      v-if="image.src"
      v-bind="forwarded"
      :src="image.src"
      :alt="alt"
      :class="cn(ui.image(), props.ui?.image)"
    />
    <AvatarFallback :delay-ms="delayMs" :class="cn(ui.fallback(), props.ui?.fallback)">
      <slot v-if="!!$slots.fallback || !!alt" name="fallback">
        {{ alt }}
      </slot>
      <slot v-else name="icon">
        <Icon :name="icon" :class="cn(ui.icon(), props.ui?.icon)" />
      </slot>
    </AvatarFallback>

    <slot />
  </AvatarRoot>
</template>
