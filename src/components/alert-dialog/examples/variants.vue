<script lang="ts" setup>
import Button from '~/components/button/button.vue'
import AlertDialog from '../alert-dialog.vue'

const variants = ['default', 'accent', 'neutral', 'info', 'success', 'warning', 'error'] as const
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <AlertDialog
      v-for="variant in variants"
      :key="variant"
      as-child
      :variant="variant"
      :title="variant"
      description="This action needs a confirmation."
      cancel-text="Cancel"
      action-text="Continue"
    >
      <Button :label="variant" :color="variant" />
    </AlertDialog>
  </div>
</template>
