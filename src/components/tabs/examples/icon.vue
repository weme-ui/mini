<script lang="ts" setup>
import TabsContent from '../tabs-content.vue'
import Tabs from '../tabs.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <Tabs default-value="invoices" class="w-full">
      <TabsContent value="invoices" label="发票" icon="ri:bill-line">
        <p class="text-sm">INV-2048 · 林晨 · ¥12,480.00</p>
      </TabsContent>
      <TabsContent value="payouts" label="打款" icon="ri:bank-card-line">
        <p class="text-sm">周五打出 3 月批次。</p>
      </TabsContent>
    </Tabs>
  </div>
</template>
