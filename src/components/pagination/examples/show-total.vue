<script lang="ts" setup>
import Pagination from '../pagination.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <Pagination :total="128" show-total total-text="共 {total} 张发票" />
  </div>
</template>
