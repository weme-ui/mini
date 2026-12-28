<script lang="ts" setup>
import { ref } from 'vue'
import Button from '~/components/button/button.vue'
import Drawer from '../drawer.vue'

const open = ref(false)
</script>

<template>
  <div class="flex items-center gap-3">
    <Drawer
      v-model:open="open"
      as-child
      side="bottom"
      :height="360"
      title="本月打款"
      description="从底部打开 3 月打款批次。"
    >
      <Button label="打款批次" />
      <template #content>
        <ul class="flex flex-col gap-1 text-sm">
          <li>09:18 已创建打款批次</li>
          <li>10:02 林晨批准了 INV-2051</li>
          <li>11:05 INV-1988 已退款</li>
        </ul>
      </template>
      <template #footer>
        <Button label="关闭" variant="ghost" @click="open = false" />
      </template>
    </Drawer>
  </div>
</template>
