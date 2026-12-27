<script lang="ts" setup>
import Button from '~/components/button/button.vue'
import Popover from '../popover.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <Popover as-child mode="hover" side="top">
      <Button label="Hover" />
      <template #content>
        <div class="p-3 text-sm">Last edited 2 hours ago.</div>
      </template>
    </Popover>
  </div>
</template>
