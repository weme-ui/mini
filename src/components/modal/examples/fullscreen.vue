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
      fullscreen
      title="更新说明"
      description="3 月打款功能这次改了什么。"
    >
      <Button label="更新说明" />
      <template #content>
        <ul class="flex flex-col gap-2 text-sm">
          <li>批量导出现在会带上手续费明细。</li>
          <li>失败的打款仍保留原发票链接。</li>
          <li>编辑可以评论，不必打开结算页。</li>
        </ul>
      </template>
      <template #footer>
        <Button label="关闭" variant="ghost" @click="open = false" />
        <Button label="知道了" @click="open = false" />
      </template>
    </Modal>
  </div>
</template>
