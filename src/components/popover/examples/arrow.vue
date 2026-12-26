<script lang="ts" setup>
import Button from '~/components/button/button.vue'
import Popover from '../popover.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <Popover as-child :arrow="false">
      <Button label="No arrow" />
      <template #content>
        <div class="p-3 text-sm">Content without an arrow.</div>
      </template>
    </Popover>
  </div>
</template>
