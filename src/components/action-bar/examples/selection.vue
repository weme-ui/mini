<script lang="ts" setup>
import { computed, ref } from 'vue'
import ActionBar from '../action-bar.vue'

const root = ref<HTMLElement>()
const customers = [
  { id: 'c1', name: '林晨' },
  { id: 'c2', name: '周宁' },
  { id: 'c3', name: '陈可' },
]
const selected = ref(['c1', 'c2', 'c3'])
const open = computed(() => selected.value.length > 0)

function clearSelection() {
  selected.value = []
}
</script>

<template>
  <div ref="root" class="relative flex flex-col gap-3 w-full h-56 overflow-hidden p-4">
    <label
      v-for="customer in customers"
      :key="customer.id"
      class="flex items-center gap-3 w-full text-sm"
    >
      <input v-model="selected" type="checkbox" :value="customer.id" />
      <span>{{ customer.name }}</span>
    </label>
    <ActionBar :open="open" :portal="root" class="absolute" @close="clearSelection">
      <template #selection>已选 {{ selected.length }} 条</template>
    </ActionBar>
  </div>
</template>
