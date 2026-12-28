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
      icon="ri:share-forward-line"
      title="分享 3 月结算单"
      description="拿到链接的人都可以查看这份结算。"
    >
      <Button label="分享" />
      <template #content>
        <p class="text-sm">https://weme.example/r/mar-settlement</p>
      </template>
      <template #footer>
        <Button label="完成" variant="ghost" @click="open = false" />
        <Button label="复制链接" @click="open = false" />
      </template>
    </Modal>
  </div>
</template>
