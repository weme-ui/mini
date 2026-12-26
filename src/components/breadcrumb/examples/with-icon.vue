<script lang="ts" setup>
import Breadcrumb from '../breadcrumb.vue'

const items = [
  { label: 'Workspace', icon: 'ri:home-line', to: '/mini' },
  { label: 'Billing', icon: 'ri:bank-card-line', to: '/mini/components/' },
  { label: 'INV-2048', icon: 'ri:bill-line' },
]
</script>

<template>
  <div class="flex items-center gap-3">
    <Breadcrumb :items="items" />
  </div>
</template>
