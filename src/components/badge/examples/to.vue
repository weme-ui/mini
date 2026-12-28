<script lang="ts" setup>
import Badge from '../badge.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <Badge class="relative" label="发票" to="/mini/components" />
    <Badge
      class="relative"
      label="税务指南"
      to="https://example.com/tax"
      target="_blank"
      rel="noreferrer"
    />
  </div>
</template>
