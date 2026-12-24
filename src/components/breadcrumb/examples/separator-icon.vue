<script lang="ts" setup>
import Breadcrumb from '../breadcrumb.vue'

const items = [
  { label: 'Home', to: '/components/' },
  { label: 'Components', to: '/components/breadcrumb' },
  { label: 'Breadcrumb' },
]
</script>

<template>
  <div class="flex items-center gap-3">
    <Breadcrumb :items="items" separator-icon="ri:arrow-right-s-line" />
  </div>
</template>
