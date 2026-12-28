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
      closable
      title="键盘快捷键"
      description="可用右上角关闭按钮，或点完成。"
    >
      <Button label="快捷键" />
      <template #content>
        <ul class="flex flex-col gap-1 text-sm">
          <li>⌘K 打开命令菜单</li>
          <li>⌘S 保存发票</li>
          <li>Esc 关闭对话框</li>
        </ul>
      </template>
      <template #footer>
        <Button label="完成" @click="open = false" />
      </template>
    </Modal>
  </div>
</template>
