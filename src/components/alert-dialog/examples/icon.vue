<script lang="ts" setup>
import Button from '~/components/button/button.vue'
import AlertDialog from '../alert-dialog.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <AlertDialog
      as-child
      icon="ri:error-warning-line"
      title="丢弃未保存的修改？"
      description="INV-2048 上未保存的编辑会丢失。"
      cancel-text="继续编辑"
      action-text="丢弃"
    >
      <Button label="丢弃" />
    </AlertDialog>
  </div>
</template>
