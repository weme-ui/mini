<script lang="ts" setup>
import Button from '../../button/button.vue'
import ButtonGroup from '../button-group.vue'

const sizes = ['xs', 'sm', 'md', 'lg'] as const
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <ButtonGroup v-for="size in sizes" :key="size" :size="size" gap="none">
      <Button label="日" />
      <Button label="周" />
      <Button label="月" />
    </ButtonGroup>
  </div>
</template>
