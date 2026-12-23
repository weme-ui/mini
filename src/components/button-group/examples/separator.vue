<script lang="ts" setup>
import Button from '../../button/button.vue'
import ButtonGroup from '../button-group.vue'
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <ButtonGroup separator>
      <Button label="Copy" />
      <Button label="Paste" />
      <Button label="Cut" />
    </ButtonGroup>

    <ButtonGroup orientation="vertical" separator>
      <Button label="Copy" />
      <Button label="Paste" />
      <Button label="Cut" />
    </ButtonGroup>
  </div>
</template>
