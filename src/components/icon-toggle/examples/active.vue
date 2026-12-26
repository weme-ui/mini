<script lang="ts" setup>
import IconToggle from '../icon-toggle.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <IconToggle default-icon="ri:star-line" active-icon="ri:star-fill" aria-label="Not starred" />
    <IconToggle
      default-icon="ri:star-line"
      active-icon="ri:star-fill"
      active
      aria-label="Starred invoice"
      class="data-[active]:text-warning"
    />
  </div>
</template>
