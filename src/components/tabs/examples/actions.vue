<script lang="ts" setup>
import Button from '~/components/button/button.vue'
import TabsContent from '../tabs-content.vue'
import Tabs from '../tabs.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <Tabs default-value="invoices" class="w-full">
      <TabsContent value="invoices" label="发票">
        <p class="text-sm">本月发票列表。</p>
      </TabsContent>
      <TabsContent value="settlements" label="结算">
        <p class="text-sm">3 月结算单。</p>
      </TabsContent>
      <template #actions>
        <Button label="导出" size="sm" variant="ghost" />
      </template>
    </Tabs>
  </div>
</template>
