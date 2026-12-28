<script lang="ts" setup>
import Pagination from '../pagination.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <Pagination
      :total="128"
      placement="end"
      show-total
      total-text="共 {total} 张发票"
      class="w-full"
    />
  </div>
</template>
