<script lang="ts" setup>
import Alert from '../alert.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <Alert
      class="w-full"
      icon="ri:sparkling-line"
      title="预测已就绪"
      description="模型已用上季度发票完成训练。"
    />
  </div>
</template>
