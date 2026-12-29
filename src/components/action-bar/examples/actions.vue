<script lang="ts" setup>
import { computed, ref } from 'vue'
import Button from '~/components/button/button.vue'
import ActionBar from '../action-bar.vue'

const root = ref<HTMLElement>()
const todos = ref([
  { id: 't1', title: '核对 INV-2048 回款' },
  { id: 't2', title: '补齐陈可的税号' },
  { id: 't3', title: '发送三月对账单' },
])
const selected = ref(['t1', 't2'])
const open = computed(() => selected.value.length > 0)

function clearSelection() {
  selected.value = []
}

function removeSelected() {
  todos.value = todos.value.filter((todo) => !selected.value.includes(todo.id))
  selected.value = []
}
</script>

<template>
  <div ref="root" class="relative flex flex-col gap-3 w-full h-56 overflow-hidden p-4">
    <label v-for="todo in todos" :key="todo.id" class="flex items-center gap-3 w-full text-sm">
      <input v-model="selected" type="checkbox" :value="todo.id" />
      <span>{{ todo.title }}</span>
    </label>
    <ActionBar :open="open" :portal="root" class="absolute" @close="clearSelection">
      <template #actions>
        <Button label="编辑" size="sm" />
        <Button label="删除" size="sm" color="error" variant="ghost" @click="removeSelected" />
      </template>
    </ActionBar>
  </div>
</template>
