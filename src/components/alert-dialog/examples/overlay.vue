<script lang="ts" setup>
import Button from '~/components/button/button.vue'
import AlertDialog from '../alert-dialog.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <AlertDialog
      as-child
      :overlay="false"
      title="归档这张发票？"
      description="INV-2048 将移入归档。"
      cancel-text="取消"
      action-text="归档"
    >
      <Button label="归档" />
    </AlertDialog>
  </div>
</template>
