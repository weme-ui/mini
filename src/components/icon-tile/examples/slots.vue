<script lang="ts" setup>
import Icon from '~/components/icon/icon.vue'
import IconTile from '../icon-tile.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <IconTile variant="soft" color="accent">
      <Icon name="ri:sparkling-line" class="size-4" />
    </IconTile>
    <span class="text-sm">Forecast assistant</span>
  </div>
</template>
