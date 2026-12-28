<script lang="ts" setup>
import Button from '~/components/button/button.vue'
import Popover from '../popover.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <Popover as-child modal>
      <Button label="模态" />
      <template #content>
        <div class="p-3 text-sm">外部交互已被拦住。</div>
      </template>
    </Popover>
  </div>
</template>
