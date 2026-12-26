<script lang="ts" setup>
import Button from '~/components/button/button.vue'
import Popover from '../popover.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <Popover as-child :dismissible="false">
      <Button label="Locked" />
      <template #content="{ close }">
        <div class="flex flex-col gap-2 p-3 text-sm">
          <p>Outside click and Escape emit close:prevent.</p>
          <Button size="sm" variant="outline" label="Close" @click="close?.()" />
        </div>
      </template>
    </Popover>
  </div>
</template>
