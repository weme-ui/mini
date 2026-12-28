<script lang="ts" setup>
import Button from '~/components/button/button.vue'
import ConfigProvider from '~/components/config-provider/config-provider.vue'
import Tooltip from '../tooltip.vue'

const sides = [
  'top',
  'right',
  'bottom',
  'left',
  'top-left',
  'top-right',
  'bottom-left',
  'bottom-right',
] as const
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <ConfigProvider>
      <Tooltip v-for="side in sides" :key="side" as-child :side="side" :content="`方向 ${side}`">
        <Button :label="side" />
      </Tooltip>
    </ConfigProvider>
  </div>
</template>
