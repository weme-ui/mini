<script lang="ts" setup>
import Icon from '~/components/icon/icon.vue'
import Link from '../link.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <Link to="/mini/components">
      <Icon name="ri:download-line" class="size-4" />
      Download receipt
    </Link>
  </div>
</template>
