<script lang="ts" setup>
import Button from '../button.vue'

const variants = ['solid', 'soft', 'outline', 'ghost', 'plain', 'inverted'] as const
const actions = [
  { color: 'default', label: 'Save' },
  { color: 'accent', label: 'Pay' },
  { color: 'neutral', label: 'Hold' },
  { color: 'info', label: 'Sync' },
  { color: 'success', label: 'Paid' },
  { color: 'warning', label: 'Retry' },
  { color: 'error', label: 'Void' },
] as const
</script>

<template>
  <div class="grid grid-cols-7 gap-3 place-items-center">
    <template v-for="variant in variants" :key="variant">
      <Button
        v-for="action in actions"
        :key="action.color"
        :label="action.label"
        :color="action.color"
        :variant="variant"
      />
    </template>
  </div>
</template>
