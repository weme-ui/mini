<script lang="ts" setup>
import Image from '../image.vue'

const src =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 160 96'%3E%3Crect fill='%23666' width='160' height='96'/%3E%3Ccircle cx='128' cy='28' r='12' fill='%23ddd'/%3E%3Cpath d='M0 96 L48 40 L88 72 L120 52 L160 96 Z' fill='%23bbb'/%3E%3C/svg%3E"
</script>

<template>
  <div class="flex items-center gap-3">
    <Image :src="src" width="160" height="96" aria-label="Landscape" />
  </div>
</template>
