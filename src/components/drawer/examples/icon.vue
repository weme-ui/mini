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
      icon="ri:file-list-3-line"
      title="结算备注"
      description="财务给这张发票留的说明。"
    >
      <Button label="查看备注" />
      <template #content>
        <p class="text-sm">请在 3 月 28 日前补上税号。</p>
      </template>
      <template #footer>
        <Button label="知道了" @click="open = false" />
      </template>
    </Drawer>
  </div>
</template>
