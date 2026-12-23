<script lang="ts" setup>
import Button from '../../button/button.vue'
import ButtonGroup from '../button-group.vue'

const gaps = ['none', 'xs', 'sm', 'md', 'lg'] as const
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <ButtonGroup v-for="gap in gaps" :key="gap" :gap="gap">
      <Button :label="gap" />
      <Button :label="gap" />
      <Button :label="gap" />
    </ButtonGroup>
  </div>
</template>
