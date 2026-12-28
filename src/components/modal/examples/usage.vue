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
      title="邀请成员"
      description="对方将获得此工作区的访问权限。"
    >
      <Button label="邀请" />
      <template #content>
        <div class="flex flex-col gap-1 text-sm">
          <p>ada@example.com 将以编辑身份加入。</p>
          <p class="text-subtle">可以评论和编辑发票，但不能改结算信息。</p>
        </div>
      </template>
      <template #footer>
        <Button label="取消" variant="ghost" @click="open = false" />
        <Button label="发送邀请" @click="open = false" />
      </template>
    </Modal>
  </div>
</template>
