<script lang="ts" setup>
import TabsNavItem from '../tabs-nav-item.vue'
import TabsNav from '../tabs-nav.vue'

const sizes = ['sm', 'md', 'lg'] as const
</script>

<template>
  <div class="flex flex-col gap-3 w-full">
    <TabsNav v-for="size in sizes" :key="size" :size="size" :aria-label="`${size} 发票导航`">
      <TabsNavItem to="/invoices" :label="`${size} · 发票`" active />
      <TabsNavItem to="/settlements" label="结算" />
    </TabsNav>
  </div>
</template>
