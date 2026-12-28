<script lang="ts" setup>
import { ref } from 'vue'
import Button from '~/components/button/button.vue'
import Modal from '../modal.vue'

const open = ref(false)
</script>

<template>
  <div class="flex items-center gap-3">
    <Modal
      v-model:open="open"
      as-child
      loading
      title="Uploading receipt"
      description="INV-2048 is being attached to this payout."
    >
      <Button label="Upload" />
      <template #content>
        <p class="text-sm">receipt-mar-2048.pdf · 1.8 MB</p>
      </template>
      <template #footer>
        <Button label="Cancel" variant="ghost" disabled @click="open = false" />
        <Button label="Uploading" loading />
      </template>
    </Modal>
  </div>
</template>
