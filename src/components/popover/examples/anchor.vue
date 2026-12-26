<script lang="ts" setup>
import Button from '~/components/button/button.vue'
import Popover from '../popover.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <Popover as-child>
      <Button label="Open" />
      <template #anchor>
        <span class="text-sm text-muted">Anchor</span>
      </template>
      <template #content>
        <div class="p-3 text-sm">Positioned against the anchor.</div>
      </template>
    </Popover>
  </div>
</template>
