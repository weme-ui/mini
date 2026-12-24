<script lang="ts" setup>
import Breadcrumb from '../breadcrumb.vue'

const items = [
  { label: 'Home', icon: 'ri:home-line', to: '/mini' },
  { label: 'Components', icon: 'ri:stack-line', to: '/mini/components/' },
  { label: 'Breadcrumb', icon: 'ri:more-line' },
]
</script>

<template>
  <div class="flex items-center gap-3">
    <Breadcrumb :items="items" />
  </div>
</template>
