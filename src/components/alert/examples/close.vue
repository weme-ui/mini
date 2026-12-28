<script lang="ts" setup>
import Button from '~/components/button/button.vue'
import Alert from '../alert.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <Alert
      class="w-full"
      dismissible
      status="warning"
      title="试用还剩 3 天"
      description="添加付款方式后，自动化才能继续运行。"
    >
      <template #close>
        <Button size="xs" variant="ghost" square icon="ri:close-line" aria-label="关闭试用提醒" />
      </template>
    </Alert>
  </div>
</template>
