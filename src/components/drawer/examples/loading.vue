<script lang="ts" setup>
import { ref } from 'vue'
import Button from '~/components/button/button.vue'
import Drawer from '../drawer.vue'

const open = ref(false)
</script>

<template>
  <div class="flex items-center gap-3">
    <Drawer
      v-model:open="open"
      as-child
      loading
      title="正在导出 CSV"
      description="正在整理 3 月发票。"
    >
      <Button label="导出" />
      <template #content>
        <p class="text-sm">invoices-mar.csv · 准备中</p>
      </template>
      <template #footer>
        <Button label="取消" variant="ghost" disabled @click="open = false" />
        <Button label="导出中" loading />
      </template>
    </Drawer>
  </div>
</template>
