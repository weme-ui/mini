<script lang="ts" setup>
import Pagination from '../pagination.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <Pagination
      :total="128"
      :default-page="4"
      show-more-controls
      first-page-text="首页"
      last-page-text="末页"
    />
  </div>
</template>
