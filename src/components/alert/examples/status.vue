<script lang="ts" setup>
import Alert from '../alert.vue'

const alerts = [
  {
    status: 'info',
    title: '邀请待接受',
    description: '加入链接已发到 finance@acme.com，48 小时后失效。',
  },
  {
    status: 'success',
    title: '域名已验证',
    description: 'mail.acme.com 现在可以从这个工作区发送发票。',
  },
  {
    status: 'warning',
    title: '用量已达 90%',
    description: '本结算周期还剩 1,200 次 API 调用。',
  },
  {
    status: 'error',
    title: '同步已停止',
    description: '财务连接器失去访问权限。重新连接后才能继续导入。',
  },
] as const
</script>

<template>
  <div class="flex flex-col gap-3 w-full">
    <Alert
      v-for="alert in alerts"
      :key="alert.status"
      :status="alert.status"
      :title="alert.title"
      :description="alert.description"
    />
  </div>
</template>
