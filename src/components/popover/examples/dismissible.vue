<script lang="ts" setup>
import Button from '~/components/button/button.vue'
import Popover from '../popover.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <Popover as-child :dismissible="false">
      <Button label="锁定" />
      <template #content="{ close }">
        <div class="flex flex-col gap-2 p-3 text-sm">
          <p>点外面或按 Escape 会发出 close:prevent。</p>
          <Button size="sm" variant="outline" label="关闭" @click="close?.()" />
        </div>
      </template>
    </Popover>
  </div>
</template>
