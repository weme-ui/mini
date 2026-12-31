<script lang="ts" setup>
import Button from '../../button/button.vue'
import ConfigProvider from '../../config-provider/config-provider.vue'
import Tooltip from '../tooltip.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <ConfigProvider>
      <Tooltip as-child :arrow="false" content="不显示箭头">
        <Button label="提示" />
      </Tooltip>
    </ConfigProvider>
  </div>
</template>
