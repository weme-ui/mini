<script lang="ts" setup>
import TabsContent from '../tabs-content.vue'
import Tabs from '../tabs.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <Tabs default-value="invoices" class="w-full">
      <TabsContent value="invoices" label="发票">
        <p class="text-sm">可以查看本月发票。</p>
      </TabsContent>
      <TabsContent value="archive" label="归档" disabled>
        <p class="text-sm">归档还没开放。</p>
      </TabsContent>
    </Tabs>
  </div>
</template>
