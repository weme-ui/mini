<script lang="ts" setup>
import Button from '../../button/button.vue'
import ButtonGroup from '../button-group.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <ButtonGroup disabled>
      <Button label="One" />
      <Button label="Two" />
      <Button label="Three" />
    </ButtonGroup>
  </div>
</template>
