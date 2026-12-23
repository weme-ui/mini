<script lang="ts" setup>
import Icon from '../../icon/icon.vue'
import Float from '../float.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <div class="relative size-12 rounded bg-muted">
      <Float>
        <Icon name="ri:checkbox-circle-fill" class="text-success" aria-label="Done" />
      </Float>
    </div>
  </div>
</template>
