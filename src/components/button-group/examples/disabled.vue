<script lang="ts" setup>
import Button from '../../button/button.vue'
import ButtonGroup from '../button-group.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <ButtonGroup disabled>
      <Button label="批准" />
      <Button label="驳回" />
      <Button label="暂缓" />
    </ButtonGroup>
  </div>
</template>
