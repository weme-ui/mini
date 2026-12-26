<script lang="ts" setup>
import Skeleton from '../skeleton.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-64">
    <Skeleton variant="circle" class="size-10" />
    <div class="flex flex-1 flex-col gap-2">
      <Skeleton variant="text" class="w-32" />
      <Skeleton variant="text" class="w-48" />
    </div>
  </div>
</template>
