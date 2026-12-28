<script lang="ts" setup>
import Alert from '../alert.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <Alert
      class="w-full"
      dismissible
      close-icon="ri:close-circle-line"
      status="info"
      title="Cookie 说明"
      description="我们使用 Cookie 保持登录，并记住表格筛选。"
    />
  </div>
</template>
