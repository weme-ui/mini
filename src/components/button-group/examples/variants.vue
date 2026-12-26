<script lang="ts" setup>
import Button from '../../button/button.vue'
import ButtonGroup from '../button-group.vue'

const variants = ['solid', 'soft', 'outline', 'ghost', 'plain', 'inverted'] as const
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <ButtonGroup v-for="variant in variants" :key="variant" :variant="variant">
      <Button :label="variant" />
      <Button :label="variant" />
    </ButtonGroup>
  </div>
</template>
