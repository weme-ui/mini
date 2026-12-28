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
      :overlay="false"
      title="筛选发票"
      description="背后的列表仍然可见。"
    >
      <Button label="筛选" />
      <template #content>
        <p class="text-sm">只看本月未付款的发票。</p>
      </template>
      <template #footer>
        <Button label="应用" @click="open = false" />
      </template>
    </Drawer>
  </div>
</template>
