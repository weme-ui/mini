<script lang="ts" setup>
import Separator from '../separator.vue'

const colors = ['default', 'elevated', 'inverted'] as const
</script>

<template>
  <div class="flex flex-col gap-3 w-48">
    <Separator v-for="color in colors" :key="color" :color="color" />
  </div>
</template>
