<script lang="ts" setup>
import Button from '../button.vue'

const colors = ['default', 'accent', 'neutral', 'info', 'success', 'warning', 'error'] as const
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <Button v-for="color in colors" :key="color" :label="color" :color="color" />
  </div>
</template>
