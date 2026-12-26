<script lang="ts" setup>
import Button from '~/components/button/button.vue'
import Popover from '../popover.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <Popover as-child modal>
      <Button label="Modal" />
      <template #content>
        <div class="p-3 text-sm">Outside interaction is blocked.</div>
      </template>
    </Popover>
  </div>
</template>
