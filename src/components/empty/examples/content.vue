<script lang="ts" setup>
import Button from '../../button/button.vue'
import Empty from '../empty.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-full min-h-56">
    <Empty icon="ri:inbox-line" title="No items" description="Create one to get started.">
      <Button label="Create" />
    </Empty>
  </div>
</template>
