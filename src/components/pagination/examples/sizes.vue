<script lang="ts" setup>
import Pagination from '../pagination.vue'

const sizes = ['sm', 'md', 'lg'] as const
</script>

<template>
  <div class="flex flex-col gap-3 items-center">
    <Pagination v-for="size in sizes" :key="size" :total="86" :size="size" />
  </div>
</template>
