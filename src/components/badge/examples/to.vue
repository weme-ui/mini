<script lang="ts" setup>
import Badge from '../badge.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <Badge class="relative" label="Invoices" to="/mini/components" />
    <Badge
      class="relative"
      label="Tax guide"
      to="https://example.com/tax"
      target="_blank"
      rel="noreferrer"
    />
  </div>
</template>
