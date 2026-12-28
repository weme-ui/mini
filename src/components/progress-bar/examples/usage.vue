<script lang="ts" setup>
import ProgressBar from '../progress-bar.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <ProgressBar class="w-full" label="上传发票" :model-value="64" />
  </div>
</template>
