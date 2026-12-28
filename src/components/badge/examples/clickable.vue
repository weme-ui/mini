<script lang="ts" setup>
import Badge from '../badge.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <Badge label="未付" clickable color="warning" variant="soft" />
    <Badge label="已付" clickable color="success" variant="soft" />
  </div>
</template>
