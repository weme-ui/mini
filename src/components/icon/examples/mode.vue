<script lang="ts" setup>
import Icon from '../icon.vue'

const modes = ['svg', 'bg', 'mask', 'style'] as const
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <Icon
      v-for="mode in modes"
      :key="mode"
      name="ri:bank-card-line"
      :mode="mode"
      class="size-6 text-accent"
      aria-label="Billing"
      :aria-hidden="false"
    />
  </div>
</template>
