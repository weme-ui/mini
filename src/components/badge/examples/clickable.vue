<script lang="ts" setup>
import Badge from '../badge.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <Badge label="Unpaid" clickable color="warning" variant="soft" />
    <Badge label="Paid" clickable color="success" variant="soft" />
  </div>
</template>
