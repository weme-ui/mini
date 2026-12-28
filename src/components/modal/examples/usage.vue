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
      title="Invite teammate"
      description="They will get access to this workspace."
    >
      <Button label="Invite" />
      <template #content>
        <div class="flex flex-col gap-1 text-sm">
          <p>ada@example.com will join as an editor.</p>
          <p class="text-subtle">They can comment and edit invoices, but cannot change billing.</p>
        </div>
      </template>
      <template #footer>
        <Button label="Cancel" variant="ghost" @click="open = false" />
        <Button label="Send invite" @click="open = false" />
      </template>
    </Modal>
  </div>
</template>
