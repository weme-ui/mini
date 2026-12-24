<script lang="ts" setup>
import type { IconToggleProps } from './icon-toggle.props'
import { AnimatePresence, Motion } from 'motion-v'
import { computed } from 'vue'
import { toBoolDataAttrValue } from '~/utils/props'
import Icon from '../icon/icon.vue'
import { iconToggleMotion } from './icon-toggle.style'

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<IconToggleProps>(), { motion: 'scale' })
const motion = computed(() => iconToggleMotion[props.motion])
</script>

<template>
  <AnimatePresence mode="wait">
    <Motion
      :key="active ? 'active' : 'inactive'"
      :initial="motion.initial"
      :animate="motion.animate"
      :exit="motion.exit"
      :transition="motion.transition"
      as-child
    >
      <Icon
        :data-slot="$attrs['data-slot'] || 'icon-toggle'"
        :data-active="toBoolDataAttrValue(active)"
        :name="active ? activeIcon || defaultIcon : defaultIcon"
        :class="props.class"
      />
    </Motion>
  </AnimatePresence>
</template>
