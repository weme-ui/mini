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
      loading
      title="正在上传回执"
      description="正在把回执附到 INV-2048 的打款单上。"
    >
      <Button label="上传" />
      <template #content>
        <p class="text-sm">receipt-mar-2048.pdf · 1.8 MB</p>
      </template>
      <template #footer>
        <Button label="取消" variant="ghost" disabled @click="open = false" />
        <Button label="上传中" loading />
      </template>
    </Modal>
  </div>
</template>
