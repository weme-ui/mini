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
      :width="520"
      title="发票明细"
      description="加宽后能放下收款进度和备注。"
    >
      <Button label="加宽明细" />
      <template #content>
        <div class="flex flex-col gap-1 text-sm">
          <p>INV-2048 · 林晨</p>
          <p class="text-subtle">已收 ¥8,000.00 · 余款 ¥4,480.00</p>
        </div>
      </template>
      <template #footer>
        <Button label="关闭" variant="ghost" @click="open = false" />
      </template>
    </Drawer>
  </div>
</template>
