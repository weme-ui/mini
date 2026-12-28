<script lang="ts" setup>
import TabsNavItem from '../tabs-nav-item.vue'
import TabsNav from '../tabs-nav.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <TabsNav class="w-full" aria-label="带图标的发票导航">
      <TabsNavItem to="/invoices" label="发票" icon="ri:bill-line" active />
      <TabsNavItem to="/payouts" label="打款" icon="ri:bank-card-line" />
    </TabsNav>
  </div>
</template>
