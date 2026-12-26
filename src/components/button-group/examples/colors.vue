<script lang="ts" setup>
import Button from '../../button/button.vue'
import ButtonGroup from '../button-group.vue'

const colors = ['default', 'accent', 'neutral', 'info', 'success', 'warning', 'error'] as const
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <ButtonGroup v-for="color in colors" :key="color" :color="color">
      <Button label="Keep" />
      <Button label="Void" />
    </ButtonGroup>
  </div>
</template>
