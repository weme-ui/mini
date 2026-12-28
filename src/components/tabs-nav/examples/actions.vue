<script lang="ts" setup>
import Button from '~/components/button/button.vue'
import TabsNavItem from '../tabs-nav-item.vue'
import TabsNav from '../tabs-nav.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <TabsNav class="w-full" aria-label="带操作的发票导航">
      <TabsNavItem to="/invoices" label="发票" active />
      <TabsNavItem to="/settlements" label="结算" />
      <template #actions>
        <Button label="导出" size="sm" variant="ghost" />
      </template>
    </TabsNav>
  </div>
</template>
