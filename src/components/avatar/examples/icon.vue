<script lang="ts" setup>
import Icon from '~/components/icon/icon.vue'
import Avatar from '../avatar.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <Avatar size="lg">
      <template #icon>
        <Icon name="ri:building-line" class="size-4" />
      </template>
    </Avatar>
    <div class="flex flex-col">
      <span class="text-sm font-medium text-highlighted">Acme Logistics</span>
      <span class="text-xs text-muted">Company account</span>
    </div>
  </div>
</template>
