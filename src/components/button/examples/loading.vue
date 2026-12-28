<script lang="ts" setup>
import Button from '../button.vue'
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <Button label="发布发票" loading />
    <Button label="发送提醒" loading loading-label="发送中…" loading-icon="ri:loader-3-line" />
  </div>
</template>
