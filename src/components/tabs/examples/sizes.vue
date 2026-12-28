<script lang="ts" setup>
import TabsContent from '../tabs-content.vue'
import Tabs from '../tabs.vue'

const sizes = ['sm', 'md', 'lg'] as const
</script>

<template>
  <div class="flex flex-col gap-3 w-full">
    <Tabs v-for="size in sizes" :key="size" :size="size" default-value="invoices">
      <TabsContent value="invoices" label="发票">
        <p class="text-sm">{{ size }} · 待收款 INV-2048</p>
      </TabsContent>
      <TabsContent value="settlements" label="结算">
        <p class="text-sm">{{ size }} · 3 月结算</p>
      </TabsContent>
    </Tabs>
  </div>
</template>
