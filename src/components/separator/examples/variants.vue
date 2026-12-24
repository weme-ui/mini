<script lang="ts" setup>
import Separator from '../separator.vue'

const variants = ['solid', 'dashed', 'dotted', 'gradient'] as const
</script>

<template>
  <div class="flex flex-col gap-3 w-48">
    <Separator v-for="variant in variants" :key="variant" :variant="variant" />
  </div>
</template>
