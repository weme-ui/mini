<script lang="ts" setup>
import Button from '~/components/button/button.vue'
import Popover from '../popover.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <Popover as-child>
      <Button label="打开" />
      <template #anchor>
        <span class="text-sm text-muted">锚点</span>
      </template>
      <template #content>
        <div class="p-3 text-sm">相对锚点定位。</div>
      </template>
    </Popover>
  </div>
</template>
