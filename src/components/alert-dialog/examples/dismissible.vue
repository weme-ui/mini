<script lang="ts" setup>
import Button from '~/components/button/button.vue'
import AlertDialog from '../alert-dialog.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <AlertDialog
      as-child
      dismissible
      title="离开此页？"
      description="可以按 Escape 关闭这个确认框。"
      cancel-text="留下"
      action-text="离开"
    >
      <Button label="离开" />
    </AlertDialog>
  </div>
</template>
