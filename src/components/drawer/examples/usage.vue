<script lang="ts" setup>
import { ref } from 'vue'
import Button from '~/components/button/button.vue'
import Drawer from '../drawer.vue'

const open = ref(false)
</script>

<template>
  <div class="flex items-center gap-3">
    <Drawer v-model:open="open" as-child title="发票明细" description="查看 INV-2048 的收款进度。">
      <Button label="打开明细" />
      <template #content>
        <div class="flex flex-col gap-1 text-sm">
          <p>INV-2048 · 林晨</p>
          <p class="text-subtle">3 月 31 日到期 · ¥12,480.00</p>
        </div>
      </template>
      <template #footer>
        <Button label="关闭" variant="ghost" @click="open = false" />
        <Button label="打开发票" @click="open = false" />
      </template>
    </Drawer>
  </div>
</template>
