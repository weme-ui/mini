<script lang="ts" setup>
import Link from '../link.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <Link to="/mini/components" label="Default" />
    <Link to="/mini/components" label="Unstyled" unstyled />
  </div>
</template>
