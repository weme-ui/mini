<script lang="ts" setup>
import { computed, ref } from 'vue'
import Button from '~/components/button/button.vue'
import ActionBar from '../action-bar.vue'

const root = ref<HTMLElement>()
const contacts = [
  { id: 'p1', name: '林晨' },
  { id: 'p2', name: '周宁' },
  { id: 'p3', name: '陈可' },
]
const selected = ref(['p1', 'p2'])
const open = computed(() => selected.value.length > 0)

function clearSelection() {
  selected.value = []
}
</script>

<template>
  <div ref="root" class="relative flex flex-col gap-3 w-full h-56 overflow-hidden p-4">
    <label
      v-for="contact in contacts"
      :key="contact.id"
      class="flex items-center gap-3 w-full text-sm"
    >
      <input v-model="selected" type="checkbox" :value="contact.id" />
      <span>{{ contact.name }}</span>
    </label>
    <ActionBar :open="open" :portal="root" class="absolute" safe-area @close="clearSelection">
      <template #selection>已选 {{ selected.length }} 条</template>
      <template #actions>
        <Button label="编辑" size="sm" />
        <Button label="删除" size="sm" color="error" variant="ghost" />
      </template>
    </ActionBar>
  </div>
</template>
