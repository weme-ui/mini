<script lang="ts" setup>
import { ref } from 'vue'
import Button from '~/components/button/button.vue'
import Modal from '../modal.vue'

const open = ref(false)
const blocked = ref(0)
</script>

<template>
  <div class="flex items-center gap-3">
    <Modal
      v-model:open="open"
      as-child
      :dismissible="false"
      title="未保存的评论"
      description="按 Escape 或点外面都不会关闭这个对话框。"
      @close:prevent="blocked += 1"
    >
      <Button label="编辑评论" />
      <template #content>
        <div class="flex flex-col gap-1 text-sm">
          <p>内容没问题，能不能补上 3 月打款日期？</p>
          <p v-if="blocked" class="text-subtle">已拦截关闭 {{ blocked }} 次。</p>
        </div>
      </template>
      <template #footer>
        <Button label="继续编辑" variant="ghost" @click="open = false" />
        <Button label="丢弃" color="error" @click="open = false" />
      </template>
    </Modal>
  </div>
</template>
