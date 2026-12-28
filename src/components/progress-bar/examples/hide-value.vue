<script lang="ts" setup>
import ProgressBar from '../progress-bar.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <ProgressBar class="w-full" label="生成报表" hide-value :model-value="40" />
  </div>
</template>
