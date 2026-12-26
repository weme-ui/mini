<script lang="ts" setup>
import Button from '~/components/button/button.vue'
import ConfigProvider from '~/components/config-provider/config-provider.vue'
import Tooltip from '../tooltip.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <ConfigProvider>
      <Tooltip as-child icon="ri:file-copy-line" content="Copy invoice number">
        <Button label="Copy" />
      </Tooltip>
    </ConfigProvider>
  </div>
</template>
