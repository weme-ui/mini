<script lang="ts" setup>
import Breadcrumb from '../breadcrumb.vue'

const items = [
  { label: 'Workspace', to: '/mini' },
  { label: 'Billing', to: '/mini/components/' },
  { label: 'INV-2048' },
]
</script>

<template>
  <div class="flex items-center gap-3">
    <Breadcrumb :items="items" :link-props="{ variant: 'underline', color: 'accent' }" />
  </div>
</template>
