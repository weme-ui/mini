<script lang="ts" setup>
import type { ActionBarEmits, ActionBarProps } from './action-bar.props'
import { onKeyStroke, reactivePick, useMounted, useVModel } from '@vueuse/core'
import { AnimatePresence, Motion } from 'motion-v'
import { Primitive, useForwardPropsEmits } from 'reka-ui'
import { computed, Teleport, toRef } from 'vue'
import { usePortal } from '~/composables/use-portal'
import { toBoolValue } from '~/utils/props'
import { cn } from '~/utils/styles'
import Icon from '../icon/icon.vue'
import { useActionBarStyle } from './action-bar.style'

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<ActionBarProps>(), {
  closeIcon: 'ri:close-line',
  closeOnEscape: true,
  safeArea: false,
})

const emits = defineEmits<ActionBarEmits>()
const delegated = reactivePick(props, 'as', 'asChild')
const forwarded = useForwardPropsEmits(delegated, emits)

const isMounted = useMounted()
const portal = usePortal(toRef(() => props.portal))
const open = useVModel(props, 'open', emits, { defaultValue: false })

if (props.closeOnEscape) {
  onKeyStroke('Escape', () => {
    open.value = false
  })
}

const morph = {
  initial: { opacity: 0, y: '10%' },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: '10%' },
  transition: { duration: 0.2, ease: 'easeInOut' },
}

const ui = computed(() =>
  useActionBarStyle({
    safeArea: toBoolValue(props.safeArea),
  }),
)

function handleClose() {
  open.value = false
  emits('close')
}
</script>

<template>
  <Teleport v-if="isMounted || !!forceMount" :to="portal.to" :disabled="disabled" :defer="defer">
    <AnimatePresence>
      <Motion v-if="open && !disabled" v-bind="morph" as-child>
        <Primitive
          v-bind="{ ...forwarded, ...$attrs }"
          tabindex="-1"
          role="dialog"
          :data-slot="$attrs['data-slot'] ?? 'action-bar'"
          :data-state="open ? 'open' : 'closed'"
          :class="cn(ui.root(), props.ui?.root, props.class)"
        >
          <div :class="cn(ui.viewport(), props.ui?.viewport)">
            <template v-if="!!$slots.selection">
              <div :class="cn(ui.selection(), props.ui?.selection)">
                <slot name="selection" />
              </div>

              <div aria-hidden="true" :class="cn(ui.separator(), props.ui?.separator)" />
            </template>

            <template v-if="!!$slots.actions">
              <div :class="cn(ui.actions(), props.ui?.actions)">
                <slot name="actions" />
              </div>

              <div aria-hidden="true" :class="cn(ui.separator(), props.ui?.separator)" />
            </template>

            <button
              type="button"
              aria-label="Close"
              :class="cn(ui.cleanup(), props.ui?.cleanup)"
              @click="handleClose"
            >
              <slot name="close">
                <Icon :name="closeIcon" />
              </slot>
            </button>
          </div>
        </Primitive>
      </Motion>
    </AnimatePresence>
  </Teleport>
</template>
