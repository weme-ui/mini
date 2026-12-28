<script lang="ts" setup>
import { ref } from 'vue'
import Button from '~/components/button/button.vue'
import Drawer from '../drawer.vue'

const sides = [
  { side: 'top', label: '顶部' },
  { side: 'right', label: '右侧' },
  { side: 'bottom', label: '底部' },
  { side: 'left', label: '左侧' },
] as const
const openSide = ref<(typeof sides)[number]['side'] | null>(null)
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <Drawer
      v-for="item in sides"
      :key="item.side"
      :open="openSide === item.side"
      as-child
      :side="item.side"
      title="筛选发票"
      :description="`从${item.label}打开本月未付款列表。`"
      @update:open="(value) => (openSide = value ? item.side : null)"
    >
      <Button :label="item.label" />
      <template #content>
        <p class="text-sm">只看 3 月逾期和争议中的发票。</p>
      </template>
      <template #footer>
        <Button label="关闭" variant="ghost" @click="openSide = null" />
      </template>
    </Drawer>
  </div>
</template>
