<script lang="ts" setup>
import Kbd from '../kbd.vue'

const keys: Array<string | string[]> = [
  'command',
  'shift',
  'enter',
  'escape',
  'meta_k',
  ['meta', 'shift', 'p'],
]
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <Kbd v-for="key in keys" :key="String(key)" :value="key" />
  </div>
</template>
