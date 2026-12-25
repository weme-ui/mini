<script lang="ts" setup>
import Button from '../../button/button.vue'
import ConfigProvider from '../config-provider.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <ConfigProvider dir="rtl">
      <Button label="Button" />
    </ConfigProvider>
  </div>
</template>
