<script lang="ts" setup>
import Alert from '../alert.vue'
</script>

<template>
  <div class="flex flex-col gap-3 w-full">
    <Alert
      class="w-full"
      to="/mini/components"
      status="info"
      title="更新说明"
      description="查看本周结算更新改了什么。"
    />
    <Alert
      class="w-full"
      to="https://status.example.com"
      target="_blank"
      rel="noreferrer"
      external-icon="ri:share-box-line"
      status="warning"
      title="支付通道故障"
      description="银行卡付款出现延迟。打开状态页查看实时进展。"
    />
  </div>
</template>
