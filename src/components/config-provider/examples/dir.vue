<script lang="ts" setup>
import ButtonGroup from '~/components/button-group/button-group.vue'
import Button from '~/components/button/button.vue'
import ConfigProvider from '../config-provider.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <ConfigProvider dir="rtl">
      <ButtonGroup>
        <Button label="اليوم" />
        <Button label="الأسبوع" />
        <Button label="الشهر" />
      </ButtonGroup>
    </ConfigProvider>
  </div>
</template>
