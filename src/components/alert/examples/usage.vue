<script lang="ts" setup>
import Alert from '../alert.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <Alert
      class="w-full"
      status="warning"
      title="付款失败"
      description="尾号 4242 的银行卡被拒。请更新结算信息，以免工作区停用。"
    />
  </div>
</template>
