<script lang="ts" setup>
import TabsContent from '../tabs-content.vue'
import Tabs from '../tabs.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <Tabs default-value="invoices" class="w-full">
      <TabsContent value="invoices" label="发票">
        <p class="text-sm">本月还有 3 张发票未收款。</p>
      </TabsContent>
      <TabsContent value="settlements" label="结算">
        <p class="text-sm">3 月结算单已发给林晨。</p>
      </TabsContent>
      <TabsContent value="payouts" label="打款">
        <p class="text-sm">下一批打款在周五。</p>
      </TabsContent>
    </Tabs>
  </div>
</template>
