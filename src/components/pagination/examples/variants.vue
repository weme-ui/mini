<script lang="ts" setup>
import Pagination from '../pagination.vue'

const variants = ['default', 'outline'] as const
</script>

<template>
  <div class="flex flex-col gap-3 items-center">
    <Pagination v-for="variant in variants" :key="variant" :total="86" :variant="variant" />
  </div>
</template>
