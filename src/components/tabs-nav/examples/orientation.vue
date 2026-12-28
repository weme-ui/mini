<script lang="ts" setup>
import TabsNavItem from '../tabs-nav-item.vue'
import TabsNav from '../tabs-nav.vue'
</script>

<template>
  <div class="flex flex-col gap-3 w-full">
    <TabsNav orientation="horizontal" aria-label="横向发票导航">
      <TabsNavItem to="/invoices" label="发票" active />
      <TabsNavItem to="/settlements" label="结算" />
    </TabsNav>
    <TabsNav orientation="vertical" aria-label="纵向发票导航">
      <TabsNavItem to="/invoices" label="发票" active />
      <TabsNavItem to="/settlements" label="结算" />
    </TabsNav>
  </div>
</template>
