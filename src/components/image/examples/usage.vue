<script lang="ts" setup>
import Image from '../image.vue'

const src =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 180'%3E%3Crect fill='%231f2937' width='320' height='180'/%3E%3Crect x='24' y='28' width='120' height='12' rx='2' fill='%239ca3af'/%3E%3Crect x='24' y='52' width='200' height='8' rx='2' fill='%236b7280'/%3E%3Crect x='24' y='72' width='168' height='8' rx='2' fill='%236b7280'/%3E%3Crect x='24' y='112' width='80' height='36' rx='4' fill='%234f46e5'/%3E%3C/svg%3E"
</script>

<template>
  <div class="flex items-center gap-3">
    <Image
      :src="src"
      alt="Invoice INV-2048 preview"
      width="320"
      height="180"
      class="rounded-lg"
      aria-label="Invoice INV-2048 preview"
    />
  </div>
</template>
