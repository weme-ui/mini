<script lang="ts" setup>
import Button from '../button.vue'

const actions = [
  { variant: 'solid', label: 'Approve payout' },
  { variant: 'soft', label: 'Save draft' },
  { variant: 'outline', label: 'Download PDF' },
  { variant: 'ghost', label: 'View history' },
  { variant: 'plain', label: 'Skip for now' },
  { variant: 'inverted', label: 'Upgrade plan' },
] as const
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <Button
      v-for="action in actions"
      :key="action.variant"
      :label="action.label"
      :variant="action.variant"
    />
  </div>
</template>
