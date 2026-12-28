<script lang="ts" setup>
import Button from '../../button/button.vue'
import ButtonGroup from '../button-group.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <ButtonGroup loop>
      <Button label="收件箱" />
      <Button label="已发送" />
      <Button label="归档" />
    </ButtonGroup>
  </div>
</template>
