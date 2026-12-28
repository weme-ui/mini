<script lang="ts" setup>
import Avatar from '../avatar.vue'

const people = [
  { color: 'default', alt: '林' },
  { color: 'accent', alt: '安' },
  { color: 'neutral', alt: '江' },
  { color: 'info', alt: '沈' },
  { color: 'success', alt: '裴' },
  { color: 'warning', alt: '宁' },
  { color: 'error', alt: '丁' },
  { color: 'inverted', alt: '姚' },
] as const
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <Avatar v-for="person in people" :key="person.color" :color="person.color" :alt="person.alt" />
  </div>
</template>
