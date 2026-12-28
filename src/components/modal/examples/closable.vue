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
      closable
      title="Keyboard shortcuts"
      description="Use the close button in the corner, or Done."
    >
      <Button label="Shortcuts" />
      <template #content>
        <ul class="flex flex-col gap-1 text-sm">
          <li>⌘K Open command menu</li>
          <li>⌘S Save invoice</li>
          <li>Esc Close dialog</li>
        </ul>
      </template>
      <template #footer>
        <Button label="Done" @click="open = false" />
      </template>
    </Modal>
  </div>
</template>
