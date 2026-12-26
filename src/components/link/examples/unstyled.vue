<script lang="ts" setup>
import Link from '../link.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <Link to="/mini/components" label="Styled invoice link" />
    <Link to="/mini/components" label="Unstyled invoice link" unstyled class="text-accent" />
  </div>
</template>
