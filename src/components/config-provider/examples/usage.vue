<script lang="ts" setup>
import Button from '~/components/button/button.vue'
import ConfigProvider from '../config-provider.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <ConfigProvider locale="zh-CN">
      <Button label="保存发票" />
    </ConfigProvider>
  </div>
</template>
