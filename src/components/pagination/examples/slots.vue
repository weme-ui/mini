<script lang="ts" setup>
import Pagination from '../pagination.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <Pagination :total="128" :default-page="6" show-total show-more-controls>
      <template #total="{ total }"> {{ total }} invoices </template>
      <template #prev> Previous </template>
      <template #page="{ item }">
        {{ item.value }}
      </template>
      <template #next> Next </template>
    </Pagination>
  </div>
</template>
