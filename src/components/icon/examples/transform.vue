<script lang="ts" setup>
import Icon from '../icon.vue'
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <Icon name="ri:arrow-right-line" class="size-5" aria-label="Next" :aria-hidden="false" />
    <Icon
      name="ri:arrow-right-line"
      class="size-5"
      flip="horizontal"
      aria-label="Previous"
      :aria-hidden="false"
    />
    <Icon
      name="ri:loader-4-line"
      class="size-5"
      :rotate="1"
      aria-label="Refreshing"
      :aria-hidden="false"
    />
  </div>
</template>
