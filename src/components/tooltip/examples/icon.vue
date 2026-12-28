<script lang="ts" setup>
import Button from '~/components/button/button.vue'
import ConfigProvider from '~/components/config-provider/config-provider.vue'
import Tooltip from '../tooltip.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <ConfigProvider>
      <Tooltip as-child icon="ri:file-copy-line" content="复制发票号">
        <Button label="复制" />
      </Tooltip>
    </ConfigProvider>
  </div>
</template>
