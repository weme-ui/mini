<script lang="ts" setup>
import Separator from '../separator.vue'
</script>

<template>
  <div class="flex items-center gap-3 h-12">
    <div class="flex flex-col gap-3 w-32">
      <span class="text-sm">Amount</span>
      <Separator />
      <span class="text-sm">Tax</span>
    </div>
    <Separator orientation="vertical" />
    <span class="text-sm">¥2,480.00</span>
  </div>
</template>
