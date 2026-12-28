<script lang="ts" setup>
import TabsNavItem from '../tabs-nav-item.vue'
import TabsNav from '../tabs-nav.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <TabsNav class="w-full" aria-label="含禁用项的发票导航">
      <TabsNavItem to="/invoices" label="发票" active />
      <TabsNavItem to="/archive" label="归档" disabled />
    </TabsNav>
  </div>
</template>
