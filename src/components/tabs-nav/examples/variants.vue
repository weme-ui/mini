<script lang="ts" setup>
import TabsNavItem from '../tabs-nav-item.vue'
import TabsNav from '../tabs-nav.vue'

const variants = ['line', 'pill', 'capsule'] as const
</script>

<template>
  <div class="flex flex-col gap-3 w-full">
    <TabsNav
      v-for="variant in variants"
      :key="variant"
      :variant="variant"
      :aria-label="`${variant} 发票导航`"
    >
      <TabsNavItem to="/invoices" label="发票" active />
      <TabsNavItem to="/settlements" :label="`${variant} · 结算`" />
    </TabsNav>
  </div>
</template>
