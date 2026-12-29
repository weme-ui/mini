<script lang="ts" setup>
import { computed, ref } from 'vue'
import Button from '~/components/button/button.vue'
import Icon from '~/components/icon/icon.vue'
import ActionBar from '../action-bar.vue'

const root = ref<HTMLElement>()
const claims = [
  { id: 'EX-18', title: '差旅报销' },
  { id: 'EX-19', title: '办公用品' },
  { id: 'EX-20', title: '客户招待' },
]
const selected = ref(['EX-18', 'EX-19'])
const open = computed(() => selected.value.length > 0)

function clearSelection() {
  selected.value = []
}
</script>

<template>
  <div ref="root" class="relative flex flex-col gap-3 w-full h-56 overflow-hidden p-4">
    <label v-for="claim in claims" :key="claim.id" class="flex items-center gap-3 w-full text-sm">
      <input v-model="selected" type="checkbox" :value="claim.id" />
      <span>{{ claim.id }}</span>
      <span>{{ claim.title }}</span>
    </label>
    <ActionBar :open="open" :portal="root" class="absolute" @close="clearSelection">
      <template #selection>已选 {{ selected.length }} 条</template>
      <template #actions>
        <Button label="编辑" size="sm" />
        <Button label="删除" size="sm" color="error" variant="ghost" />
      </template>
      <template #close>
        <Icon name="ri:close-circle-line" />
      </template>
    </ActionBar>
  </div>
</template>
