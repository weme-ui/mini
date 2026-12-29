<script lang="ts" setup>
import type { MetricsProps } from './metrics.props'
import { Primitive, useId } from 'reka-ui'
import { computed, toRef, useAttrs, useSlots } from 'vue'
import { useNumberFormatter } from '~/composables/use-number-formatter'
import { cn } from '~/utils/styles'
import Icon from '../icon/icon.vue'
import { useMetricsStyle } from './metrics.style'

const props = withDefaults(defineProps<MetricsProps>(), {
  trend: 'default',
  orientation: 'horizontal',
  format: () => ({ style: 'decimal' }),
})

const options = toRef(() => props.format)
const formatter = useNumberFormatter(options.value)

const formattedValue = computed(() => {
  const value =
    options.value.style === 'percent' ? Number(props.value ?? 0) : Number(props.value ?? 0)
  return formatter.value.format(value)
})

const slots = useSlots()

const hasIcon = computed(() => !!slots.icon || !!props.icon)
const hasTitle = computed(() => !!slots.title || !!props.title)
const hasDescription = computed(() => !!slots.description || !!props.description)

const attrs = useAttrs()

const id = computed(() => useId(attrs.id as string | undefined, 'metrics'))
const titleId = computed(() => (hasTitle.value ? `${id.value}-title` : undefined))
const descriptionId = computed(() => (hasDescription.value ? `${id.value}-desc` : undefined))

const ui = computed(() =>
  useMetricsStyle({
    orientation: props.orientation,
  }),
)
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    :id="id"
    :aria-labelledby="titleId"
    :aria-describedby="descriptionId"
    :data-slot="$attrs['data-slot'] ?? 'metrics'"
    :class="cn(ui.root(), props.ui?.root, props.class)"
  >
    <div :class="cn(ui.header(), props.ui?.header)">
      <slot v-if="hasIcon" name="icon">
        <Icon v-if="icon" :name="icon" :class="cn(ui.icon(), props.ui?.icon)" />
      </slot>

      <div :class="cn(ui.overview(), props.ui?.overview)">
        <slot v-if="hasTitle" name="title">
          <h2 :id="titleId" :class="cn(ui.title(), props.ui?.title)">{{ title }}</h2>
        </slot>

        <slot v-if="hasDescription" name="description">
          <p :id="descriptionId" :class="cn(ui.description(), props.ui?.description)">
            {{ description }}
          </p>
        </slot>
      </div>

      <slot v-if="!!$slots.action" name="action" />
    </div>

    <div :class="cn(ui.content(), props.ui?.content)">
      <div v-if="!!$slots.value || value" :class="cn(ui.value(), props.ui?.value)">
        <slot name="value" :value="formattedValue">
          {{ formattedValue }}
        </slot>
      </div>

      <div v-if="!!$slots.trend" :class="cn(ui.trend(), props.ui?.trend)">
        <slot name="trend" />
      </div>
    </div>

    <div v-if="!!$slots.footer" :class="cn(ui.footer(), props.ui?.footer)">
      <slot name="footer" />
    </div>
  </Primitive>
</template>
