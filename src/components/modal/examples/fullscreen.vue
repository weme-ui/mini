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
      fullscreen
      title="Release notes"
      description="What changed in the March payouts update."
    >
      <Button label="Changelog" />
      <template #content>
        <ul class="flex flex-col gap-2 text-sm">
          <li>Batch export now includes fee breakdowns.</li>
          <li>Failed payouts keep the original invoice link.</li>
          <li>Editors can comment without opening billing.</li>
        </ul>
      </template>
      <template #footer>
        <Button label="Close" variant="ghost" @click="open = false" />
        <Button label="Got it" @click="open = false" />
      </template>
    </Modal>
  </div>
</template>
