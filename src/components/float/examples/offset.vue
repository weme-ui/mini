<script lang="ts" setup>
import Icon from '../../icon/icon.vue'
import Float from '../float.vue'
</script>

<template>
  <div class="flex flex-wrap gap-8 items-center">
    <div class="relative size-12 rounded bg-muted">
      <Float placement="top-right" offset="0">
        <Icon name="ri:checkbox-circle-fill" class="text-success" aria-label="Done" />
      </Float>
    </div>

    <div class="relative size-12 rounded bg-muted">
      <Float placement="top-right" offset="6px">
        <Icon name="ri:checkbox-circle-fill" class="text-success" aria-label="Done" />
      </Float>
    </div>
  </div>
</template>
