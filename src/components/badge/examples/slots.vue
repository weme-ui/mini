<script lang="ts" setup>
import Icon from '~/components/icon/icon.vue'
import Badge from '../badge.vue'
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <Badge color="info" variant="soft">
      <template #icon>
        <Icon name="ri:time-line" class="size-3.5" />
      </template>
      Awaiting review
    </Badge>
  </div>
</template>
