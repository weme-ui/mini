<script lang="ts" setup>
import Button from '../button.vue'

const variants = ['solid', 'soft', 'outline', 'ghost', 'plain', 'inverted'] as const
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <Button v-for="variant in variants" :key="variant" :label="variant" :variant="variant" />
  </div>
</template>
