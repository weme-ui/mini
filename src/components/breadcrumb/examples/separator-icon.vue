<script lang="ts" setup>
import Breadcrumb from '../breadcrumb.vue'

const items = [
  { label: 'Home', to: '/mini' },
  { label: 'Components', to: '/mini/components/' },
  { label: 'Breadcrumb' },
]
</script>

<template>
  <div class="flex items-center gap-3">
    <Breadcrumb :items="items" separator-icon="ri:arrow-right-s-line" />
  </div>
</template>
