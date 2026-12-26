<script lang="ts" setup>
import Button from '~/components/button/button.vue'
import ConfigProvider from '~/components/config-provider/config-provider.vue'
import Tooltip from '../tooltip.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <ConfigProvider>
      <Tooltip as-child content="Copy invoice number">
        <Button label="INV-2048" />
      </Tooltip>
    </ConfigProvider>
  </div>
</template>
