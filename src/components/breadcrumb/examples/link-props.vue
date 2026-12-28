<script lang="ts" setup>
import Breadcrumb from '../breadcrumb.vue'

const items = [
  { label: '工作区', to: '/mini' },
  { label: '结算', to: '/mini/components/' },
  { label: 'INV-2048' },
]
</script>

<template>
  <div class="flex items-center gap-3">
    <Breadcrumb :items="items" :link-props="{ variant: 'underline', color: 'accent' }" />
  </div>
</template>
