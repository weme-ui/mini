<script lang="ts" setup>
import Icon from '../icon.vue'
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <Icon
      name="ri:checkbox-circle-fill"
      class="text-success size-5"
      color="currentColor"
      aria-label="Paid"
      :aria-hidden="false"
    />
    <Icon
      name="ri:error-warning-fill"
      class="text-warning size-5"
      aria-label="Due soon"
      :aria-hidden="false"
    />
    <Icon
      name="ri:close-circle-fill"
      class="text-error size-5"
      aria-label="Failed"
      :aria-hidden="false"
    />
  </div>
</template>
