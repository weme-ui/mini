<script lang="ts" setup>
import Button from '../../button/button.vue'
import ButtonGroup from '../button-group.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <ButtonGroup>
      <Button label="Day" />
      <Button label="Week" />
      <Button label="Month" />
    </ButtonGroup>
  </div>
</template>
