<script lang="ts" setup>
import Link from '../link.vue'

const variants = ['default', 'underline'] as const
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <Link
      v-for="variant in variants"
      :key="variant"
      to="/mini/components"
      :variant="variant"
      label="View invoice"
    />
  </div>
</template>
