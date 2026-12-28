<script lang="ts" setup>
import TabsContent from '../tabs-content.vue'
import Tabs from '../tabs.vue'

const variants = ['line', 'pill', 'capsule'] as const
</script>

<template>
  <div class="flex flex-col gap-3 w-full">
    <Tabs v-for="variant in variants" :key="variant" :variant="variant" default-value="invoices">
      <TabsContent value="invoices" label="发票">
        <p class="text-sm">{{ variant }} · 待收款 INV-2048</p>
      </TabsContent>
      <TabsContent value="settlements" label="结算">
        <p class="text-sm">{{ variant }} · 3 月结算</p>
      </TabsContent>
    </Tabs>
  </div>
</template>
