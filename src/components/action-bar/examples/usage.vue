<script lang="ts" setup>
import { computed, ref } from 'vue'
import Button from '~/components/button/button.vue'
import ActionBar from '../action-bar.vue'

const root = ref<HTMLElement>()
const invoices = ref([
  { id: 'INV-2048', customer: '林晨', amount: '¥12,480.00' },
  { id: 'INV-2049', customer: '周宁', amount: '¥3,260.00' },
  { id: 'INV-2050', customer: '陈可', amount: '¥860.00' },
])
const selected = ref(['INV-2048', 'INV-2049'])
const open = computed(() => selected.value.length > 0)

function clearSelection() {
  selected.value = []
}

function removeSelected() {
  invoices.value = invoices.value.filter((invoice) => !selected.value.includes(invoice.id))
  selected.value = []
}
</script>

<template>
  <div ref="root" class="relative flex flex-col gap-3 w-full h-56 overflow-hidden p-4">
    <label
      v-for="invoice in invoices"
      :key="invoice.id"
      class="flex items-center gap-3 w-full text-sm"
    >
      <input v-model="selected" type="checkbox" :value="invoice.id" />
      <span>{{ invoice.id }}</span>
      <span>{{ invoice.customer }}</span>
      <span class="ml-auto">{{ invoice.amount }}</span>
    </label>
    <ActionBar :open="open" :portal="root" class="absolute" @close="clearSelection">
      <template #selection>已选 {{ selected.length }} 条</template>
      <template #actions>
        <Button label="编辑" size="sm" />
        <Button label="删除" size="sm" color="error" variant="ghost" @click="removeSelected" />
      </template>
    </ActionBar>
  </div>
</template>
