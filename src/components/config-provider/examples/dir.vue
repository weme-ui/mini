<script lang="ts" setup>
import ButtonGroup from '~/components/button-group/button-group.vue'
import Button from '~/components/button/button.vue'
import ConfigProvider from '../config-provider.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <ConfigProvider dir="rtl">
      <ButtonGroup>
        <Button label="日" />
        <Button label="周" />
        <Button label="月" />
      </ButtonGroup>
    </ConfigProvider>
  </div>
</template>
