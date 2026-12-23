<script lang="ts" setup>
import Button from '../button.vue'
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <Button icon="ri:add-line" square size="xs" aria-label="Add extra small" />
    <Button icon="ri:add-line" square size="sm" aria-label="Add small" />
    <Button icon="ri:add-line" square size="md" aria-label="Add medium" />
    <Button icon="ri:add-line" square size="lg" aria-label="Add large" />
  </div>
</template>
