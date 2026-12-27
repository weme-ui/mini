<script lang="ts" setup>
import Button from '~/components/button/button.vue'
import AlertDialog from '../alert-dialog.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <AlertDialog
      as-child
      dismissible
      title="Leave this page?"
      description="You can close this dialog with Escape."
      cancel-text="Stay"
      action-text="Leave"
    >
      <Button label="Leave" />
    </AlertDialog>
  </div>
</template>
