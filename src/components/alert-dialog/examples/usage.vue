<script lang="ts" setup>
import Button from '~/components/button/button.vue'
import AlertDialog from '../alert-dialog.vue'

function handleConfirm() {
  alert('已确认删除')
}
</script>

<template>
  <div class="flex items-center gap-3">
    <AlertDialog
      as-child
      status="error"
      title="删除这张发票？"
      description="INV-2048 将从工作区移除。"
      cancel-text="取消"
      action-text="删除"
      @confirm="handleConfirm"
    >
      <Button label="删除" color="error" />
    </AlertDialog>
  </div>
</template>
