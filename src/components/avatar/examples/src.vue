<script lang="ts" setup>
import Avatar from '../avatar.vue'

const src =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect fill='%234f46e5' width='64' height='64'/%3E%3Ccircle cx='32' cy='24' r='12' fill='%23e0e7ff'/%3E%3Cellipse cx='32' cy='52' rx='18' ry='12' fill='%23e0e7ff'/%3E%3C/svg%3E"
</script>

<template>
  <div class="flex items-center gap-3">
    <Avatar :src="src" alt="Lin Chen" />
  </div>
</template>
