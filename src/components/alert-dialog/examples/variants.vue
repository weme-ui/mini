<script lang="ts" setup>
import Button from '~/components/button/button.vue'
import AlertDialog from '../alert-dialog.vue'

const variants = ['default', 'accent', 'neutral', 'info', 'success', 'warning', 'error'] as const

const titles = {
  default: '保存发票草稿？',
  accent: '立即付款？',
  neutral: '暂缓处理这张发票？',
  info: '同步发票状态？',
  success: '标记为已付款？',
  warning: '重试失败的导出？',
  error: '作废这张发票？',
} as const
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <AlertDialog
      v-for="variant in variants"
      :key="variant"
      as-child
      :variant="variant"
      :title="titles[variant]"
      description="此操作需要确认后才会执行。"
      cancel-text="取消"
      action-text="继续"
    >
      <Button :label="variant" :color="variant" />
    </AlertDialog>
  </div>
</template>
