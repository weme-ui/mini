<script lang="ts" setup>
import Button from '~/components/button/button.vue'
import ConfigProvider from '~/components/config-provider/config-provider.vue'
import Tooltip from '../tooltip.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <ConfigProvider>
      <Tooltip as-child disabled content="You cannot edit this invoice">
        <Button label="Locked" />
      </Tooltip>
    </ConfigProvider>
  </div>
</template>
