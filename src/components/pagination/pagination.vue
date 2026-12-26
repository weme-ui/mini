<script lang="ts" setup>
import type { PaginationEmits, PaginationProps } from './pagination.props'
import { reactivePick } from '@vueuse/core'
import {
  PaginationEllipsis,
  PaginationFirst,
  PaginationLast,
  PaginationList,
  PaginationListItem,
  PaginationNext,
  PaginationPrev,
  PaginationRoot,
  useForwardPropsEmits,
} from 'reka-ui'
import { computed } from 'vue'
import { cn } from '~/utils/styles'
import Icon from '../icon/icon.vue'
import { usePaginationStyle } from './pagination.style'

const props = withDefaults(defineProps<PaginationProps>(), {
  variant: 'default',
  size: 'md',
  placement: 'center',
  itemsPerPage: 10,
  siblingCount: 2,
  showEdges: true,
  firstPageIcon: 'ri:arrow-left-double-line',
  lastPageIcon: 'ri:arrow-right-double-line',
  prevPageIcon: 'ri:arrow-left-s-line',
  nextPageIcon: 'ri:arrow-right-s-line',
  ellipsisIcon: 'ri:more-line',
})

const emits = defineEmits<PaginationEmits>()
const delegated = reactivePick(
  props,
  'as',
  'asChild',
  'clampPage',
  'defaultPage',
  'disabled',
  'itemsPerPage',
  'page',
  'showEdges',
  'siblingCount',
  'total',
)
const forwarded = useForwardPropsEmits(delegated, emits)

const totalText = computed(() =>
  props.totalText
    ? props.totalText.replace('{total}', props.total?.toString() ?? '0')
    : `${props.total} items`,
)

const ui = computed(() =>
  usePaginationStyle({
    variant: props.variant,
    size: props.size,
    placement: props.placement,
  }),
)
</script>

<template>
  <PaginationRoot
    v-slot="{ page, pageCount }"
    v-bind="forwarded"
    :data-slot="$attrs['data-slot'] ?? 'pagination'"
    :class="cn(ui.root(), props.ui?.root, props.class)"
  >
    <slot name="start" />

    <div v-if="showTotal" :class="cn(ui.total(), props.ui?.total)">
      <slot name="total" v-bind="{ total }">
        {{ totalText }}
      </slot>
    </div>

    <PaginationList v-slot="{ items }" :class="cn(ui.list(), props.ui?.list)">
      <PaginationFirst
        v-if="showMoreControls"
        :aria-label="firstPageText"
        :class="cn(ui.page(), props.ui?.page)"
        @click="navigation?.(1)"
      >
        <slot name="first"><Icon :name="firstPageIcon" /> {{ firstPageText }}</slot>
      </PaginationFirst>

      <PaginationPrev
        :aria-label="prevPageText"
        :class="cn(ui.page(), props.ui?.page)"
        @click="navigation?.(page - 1)"
      >
        <slot name="prev"><Icon :name="prevPageIcon" /> {{ prevPageText }}</slot>
      </PaginationPrev>

      <div v-if="simple" :class="cn(ui.simple(), props.ui?.simple)">
        {{ page }} / {{ pageCount }}
      </div>

      <template v-else>
        <template v-for="(item, index) in items" :key="index">
          <PaginationListItem
            v-if="item.type === 'page'"
            :key="index"
            :value="item.value"
            :class="cn(ui.page(), props.ui?.page)"
            @click="navigation?.(item.value)"
          >
            <slot name="page" v-bind="{ item, index, page, pageCount }">{{ item.value }}</slot>
          </PaginationListItem>

          <PaginationEllipsis
            v-else
            :key="item.type"
            :class="cn(ui.ellipsis(), props.ui?.ellipsis)"
          >
            <slot name="ellipsis"><Icon :name="ellipsisIcon" /></slot>
          </PaginationEllipsis>
        </template>
      </template>

      <PaginationNext
        :aria-label="nextPageText"
        :class="cn(ui.page(), props.ui?.page)"
        @click="navigation?.(page + 1)"
      >
        <slot name="next">{{ nextPageText }} <Icon :name="nextPageIcon" /></slot>
      </PaginationNext>

      <PaginationLast
        v-if="showMoreControls"
        :aria-label="lastPageText"
        :class="cn(ui.page(), props.ui?.page)"
        @click="navigation?.(pageCount)"
      >
        <slot name="last">{{ lastPageText }} <Icon :name="lastPageIcon" /></slot>
      </PaginationLast>
    </PaginationList>

    <slot name="end" />
  </PaginationRoot>
</template>
