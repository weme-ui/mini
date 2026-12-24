<script lang="ts" setup>
import Breadcrumb from '../breadcrumb.vue'

const items = [
  { label: 'Home', icon: 'ri:home-line', to: '/components/' },
  { label: 'Components', icon: 'ri:stack-line', to: '/components/breadcrumb' },
  { label: 'Breadcrumb', icon: 'ri:more-line' },
]
</script>

<template>
  <div class="flex items-center gap-3">
    <Breadcrumb :items="items" />
  </div>
</template>
