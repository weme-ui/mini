<script lang="ts" setup>
import Kbd from '../kbd.vue'

const variants = ['soft', 'plain'] as const
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <Kbd v-for="variant in variants" :key="variant" :variant="variant" value="escape" />
  </div>
</template>
