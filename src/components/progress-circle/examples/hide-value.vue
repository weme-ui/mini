<script lang="ts" setup>
import ProgressCircle from '../progress-circle.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <ProgressCircle hide-value :model-value="40" />
  </div>
</template>
