<script lang="ts" setup>
import Alert from '../alert.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <Alert
      class="w-full"
      to="/mini/components"
      status="success"
      title="发票 INV-2048 已付款"
      description="打开回执即可下载 PDF。"
    >
      <template #overlay>
        <a href="/mini/components" aria-label="打开发票 INV-2048" />
      </template>
    </Alert>
  </div>
</template>
