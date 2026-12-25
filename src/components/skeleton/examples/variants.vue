<script lang="ts" setup>
import Skeleton from '../skeleton.vue'
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <Skeleton variant="text" class="w-48" />
    <Skeleton variant="rect" class="h-16 w-24" />
    <Skeleton variant="circle" class="size-10" />
  </div>
</template>
