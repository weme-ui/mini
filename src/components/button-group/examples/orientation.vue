<script lang="ts" setup>
import Button from '../../button/button.vue'
import ButtonGroup from '../button-group.vue'
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <ButtonGroup orientation="horizontal">
      <Button label="Invoice list" icon="ri:list-check" />
      <Button label="Payout board" icon="ri:layout-grid-line" />
    </ButtonGroup>
    <ButtonGroup orientation="vertical">
      <Button label="Move invoice up" />
      <Button label="Move invoice down" />
    </ButtonGroup>
  </div>
</template>
