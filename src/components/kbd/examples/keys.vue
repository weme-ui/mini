<script lang="ts" setup>
import Kbd from '../kbd.vue'

const keys = ['command', 'shift', 'enter', 'escape', 'meta_k'] as const
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <Kbd v-for="key in keys" :key="key" :value="key" />
  </div>
</template>
