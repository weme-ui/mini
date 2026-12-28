<script lang="ts" setup>
import Button from '~/components/button/button.vue'
import AlertDialog from '../alert-dialog.vue'

const statuses = ['info', 'success', 'warning', 'error'] as const
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <AlertDialog
      v-for="status in statuses"
      :key="status"
      as-child
      :status="status"
      :title="status"
      description="This action needs a confirmation."
      cancel-text="Cancel"
      action-text="Continue"
    >
      <Button :label="status" :color="status" />
    </AlertDialog>
  </div>
</template>
