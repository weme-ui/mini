<script lang="ts" setup>
import Button from '~/components/button/button.vue'
import Popover from '../popover.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <Popover as-child :arrow="false">
      <Button label="无箭头" />
      <template #content>
        <div class="p-3 text-sm">内容不带箭头。</div>
      </template>
    </Popover>
  </div>
</template>
