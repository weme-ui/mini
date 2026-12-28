<script lang="ts" setup>
import Pagination from '../pagination.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <Pagination :total="128" :default-page="6" show-total show-more-controls>
      <template #total="{ total }"> 共 {{ total }} 张发票 </template>
      <template #prev> 上一页 </template>
      <template #page="{ item }">
        {{ item.value }}
      </template>
      <template #next> 下一页 </template>
    </Pagination>
  </div>
</template>
