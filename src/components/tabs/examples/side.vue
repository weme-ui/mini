<script lang="ts" setup>
import TabsContent from '../tabs-content.vue'
import Tabs from '../tabs.vue'

const sides = [
  { side: 'top', label: '顶部' },
  { side: 'bottom', label: '底部' },
  { side: 'left', label: '左侧' },
  { side: 'right', label: '右侧' },
] as const
</script>

<template>
  <div class="flex flex-col gap-3 w-full">
    <Tabs v-for="item in sides" :key="item.side" :side="item.side" default-value="invoices">
      <TabsContent value="invoices" :label="item.label">
        <p class="text-sm">触发器在{{ item.label }}。</p>
      </TabsContent>
      <TabsContent value="settlements" label="结算">
        <p class="text-sm">3 月结算单已发出。</p>
      </TabsContent>
    </Tabs>
  </div>
</template>
