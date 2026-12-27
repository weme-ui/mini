<script lang="ts" setup>
import Button from '~/components/button/button.vue'
import AlertDialog from '../alert-dialog.vue'

function handleConfirm() {
  alert('confirm')
}
</script>

<template>
  <div class="flex items-center gap-3">
    <AlertDialog
      as-child
      status="error"
      title="Delete invoice?"
      description="INV-2048 will be removed from this workspace."
      cancel-text="Cancel"
      action-text="Delete"
      @confirm="handleConfirm"
    >
      <Button label="Delete" color="error" />
    </AlertDialog>
  </div>
</template>
