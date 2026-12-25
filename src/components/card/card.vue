<script lang="ts" setup>
import type { CardProps } from './card.props'
import { Primitive } from 'reka-ui'
import { computed, useSlots } from 'vue'
import { cn } from '~/utils/styles'
import Icon from '../icon/icon.vue'
import { useCardStyle } from './card.style'

const props = withDefaults(defineProps<CardProps>(), {
  orientation: 'vertical',
  size: 'md',
})

const slots = useSlots()

const hasIcon = computed(() => !!slots.icon?.() || !!props.icon)
const hasTitle = computed(() => !!slots.title?.() || !!props.title)
const hasDescription = computed(() => !!slots.description?.() || !!props.description)
const hasHeader = computed(() => !!slots.header?.() || hasTitle.value || hasDescription.value)

const ui = computed(() =>
  useCardStyle({
    orientation: props.orientation,
    size: props.size,
  }),
)
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    :aria-label="title"
    :aria-description="description"
    :data-slot="$attrs['data-slot'] ?? 'card'"
    :class="cn(ui.root(), props.ui?.root, props.class)"
  >
    <slot name="start" />

    <div :class="cn(ui.wrapper(), props.ui?.wrapper)">
      <slot>
        <div v-if="hasHeader" :class="cn(ui.header(), props.ui?.header)">
          <slot name="header">
            <slot v-if="hasIcon" name="icon">
              <Icon v-if="!!icon" :name="icon" :class="cn(ui.icon(), props.ui?.icon)" />
            </slot>

            <div
              v-if="hasTitle || hasDescription"
              :class="cn(ui.headerContent(), props.ui?.headerContent)"
            >
              <h3 v-if="hasTitle" :class="cn(ui.title(), props.ui?.title)">
                <slot name="title">{{ title }}</slot>
              </h3>

              <p v-if="hasDescription" :class="cn(ui.description(), props.ui?.description)">
                <slot name="description">{{ description }}</slot>
              </p>
            </div>

            <div v-if="!!$slots.actions" :class="cn(ui.actions(), props.ui?.actions)">
              <slot name="actions" />
            </div>
          </slot>
        </div>

        <div :class="cn(ui.content(), props.ui?.content)">
          <slot name="content" />
        </div>

        <div v-if="!!$slots.footer" :class="cn(ui.footer(), props.ui?.footer)">
          <slot name="footer" />
        </div>
      </slot>
    </div>

    <slot name="end" />
  </Primitive>
</template>
