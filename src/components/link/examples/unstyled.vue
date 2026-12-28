<script lang="ts" setup>
import Link from '../link.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <Link to="/mini/components" label="带样式的发票链接" />
    <Link to="/mini/components" label="无样式的发票链接" unstyled class="text-accent" />
  </div>
</template>
