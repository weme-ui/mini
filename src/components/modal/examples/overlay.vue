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
      :overlay="false"
      title="Invoice preview"
      description="The page behind stays visible."
    >
      <Button label="Preview" />
      <template #content>
        <div class="flex flex-col gap-1 text-sm">
          <p>INV-2048 · Ada Lovelace</p>
          <p class="text-subtle">Due 31 Mar · ¥12,480.00</p>
        </div>
      </template>
      <template #footer>
        <Button label="Close" variant="ghost" @click="open = false" />
        <Button label="Open invoice" @click="open = false" />
      </template>
    </Modal>
  </div>
</template>
