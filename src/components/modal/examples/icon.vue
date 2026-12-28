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
      icon="ri:share-forward-line"
      title="Share March report"
      description="Anyone with the link can view the settlement."
    >
      <Button label="Share" />
      <template #content>
        <p class="text-sm">https://weme.example/r/mar-settlement</p>
      </template>
      <template #footer>
        <Button label="Done" variant="ghost" @click="open = false" />
        <Button label="Copy link" @click="open = false" />
      </template>
    </Modal>
  </div>
</template>
