<script lang="ts" setup>
import Button from '../../button/button.vue'
import ButtonGroup from '../button-group.vue'
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <ButtonGroup orientation="horizontal">
      <Button label="发票列表" icon="ri:list-check" />
      <Button label="打款看板" icon="ri:layout-grid-line" />
    </ButtonGroup>
    <ButtonGroup orientation="vertical">
      <Button label="上移发票" />
      <Button label="下移发票" />
    </ButtonGroup>
  </div>
</template>
