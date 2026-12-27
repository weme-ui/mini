<script lang="ts" setup>
import Button from '~/components/button/button.vue'
import AlertDialog from '../alert-dialog.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <AlertDialog
      as-child
      :overlay="false"
      title="Archive invoice?"
      description="INV-2048 will move to the archive."
      cancel-text="Cancel"
      action-text="Archive"
    >
      <Button label="Archive" />
    </AlertDialog>
  </div>
</template>
