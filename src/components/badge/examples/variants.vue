<script lang="ts" setup>
import Badge from '../badge.vue'

const variants = ['solid', 'soft', 'outline', 'inverted'] as const
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <Badge
      v-for="variant in variants"
      :key="variant"
      label="Overdue"
      color="error"
      :variant="variant"
    />
  </div>
</template>
