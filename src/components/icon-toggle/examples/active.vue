<script lang="ts" setup>
import IconToggle from '../icon-toggle.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <IconToggle default-icon="ri:star-line" active-icon="ri:star-fill" aria-label="未加星标" />
    <IconToggle
      default-icon="ri:star-line"
      active-icon="ri:star-fill"
      active
      aria-label="已加星标的发票"
      class="data-[active]:text-warning"
    />
  </div>
</template>
