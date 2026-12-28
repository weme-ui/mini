<script lang="ts" setup>
import Button from '~/components/button/button.vue'
import AlertDialog from '../alert-dialog.vue'

const statuses = ['info', 'success', 'warning', 'error'] as const

const titles = {
  info: '同步发票状态？',
  success: '确认打款已到账？',
  warning: '发票即将到期？',
  error: '作废这张发票？',
} as const
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <AlertDialog
      v-for="status in statuses"
      :key="status"
      as-child
      :status="status"
      :title="titles[status]"
      description="此操作需要确认后才会执行。"
      cancel-text="取消"
      action-text="继续"
    >
      <Button :label="status" :color="status" />
    </AlertDialog>
  </div>
</template>
