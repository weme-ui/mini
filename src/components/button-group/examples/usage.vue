<script lang="ts" setup>
import Button from '../../button/button.vue'
import ButtonGroup from '../button-group.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <ButtonGroup>
      <Button label="Years" />
      <Button label="Months" />
      <Button label="Days" />
    </ButtonGroup>
  </div>
</template>
