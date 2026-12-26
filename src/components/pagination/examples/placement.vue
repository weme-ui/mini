<script lang="ts" setup>
import Pagination from '../pagination.vue'

const placements = ['start', 'center', 'end'] as const
</script>

<template>
  <div class="flex flex-col gap-3 w-full">
    <Pagination
      v-for="placement in placements"
      :key="placement"
      class="w-full"
      :total="86"
      :placement="placement"
    />
  </div>
</template>
