<script lang="ts" setup>
import Avatar from '../avatar.vue'

const people = [
  { color: 'default', alt: 'LC' },
  { color: 'accent', alt: 'AM' },
  { color: 'neutral', alt: 'JR' },
  { color: 'info', alt: 'SK' },
  { color: 'success', alt: 'PW' },
  { color: 'warning', alt: 'NT' },
  { color: 'error', alt: 'DH' },
  { color: 'inverted', alt: 'YO' },
] as const
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <Avatar v-for="person in people" :key="person.color" :color="person.color" :alt="person.alt" />
  </div>
</template>
