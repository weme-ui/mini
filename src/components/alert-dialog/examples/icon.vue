<script lang="ts" setup>
import Button from '~/components/button/button.vue'
import AlertDialog from '../alert-dialog.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <AlertDialog
      as-child
      icon="ri:error-warning-line"
      title="Discard changes?"
      description="Unsaved edits on INV-2048 will be lost."
      cancel-text="Keep editing"
      action-text="Discard"
    >
      <Button label="Discard" />
    </AlertDialog>
  </div>
</template>
