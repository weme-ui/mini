<script lang="ts" setup>
import { ref } from 'vue'
import Button from '~/components/button/button.vue'
import Modal from '../modal.vue'

const open = ref(false)
</script>

<template>
  <div class="flex items-center gap-3">
    <Modal
      v-model:open="open"
      as-child
      :overlay="false"
      title="发票预览"
      description="背后的页面仍然可见。"
    >
      <Button label="预览" />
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
    </Modal>
  </div>
</template>
