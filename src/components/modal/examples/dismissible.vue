<script lang="ts" setup>
import { ref } from 'vue'
import Button from '~/components/button/button.vue'
import Modal from '../modal.vue'

const open = ref(false)
const blocked = ref(0)
</script>

<template>
  <div class="flex items-center gap-3">
    <Modal
      v-model:open="open"
      as-child
      :dismissible="false"
      title="Unsaved comment"
      description="Escape and outside click will not close this dialog."
      @close:prevent="blocked += 1"
    >
      <Button label="Edit comment" />
      <template #content>
        <div class="flex flex-col gap-1 text-sm">
          <p>Looks good, but can we mention the March payout date?</p>
          <p v-if="blocked" class="text-subtle">Close blocked {{ blocked }} time(s).</p>
        </div>
      </template>
      <template #footer>
        <Button label="Keep editing" variant="ghost" @click="open = false" />
        <Button label="Discard" color="error" @click="open = false" />
      </template>
    </Modal>
  </div>
</template>
