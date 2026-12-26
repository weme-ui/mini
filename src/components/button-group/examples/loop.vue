<script lang="ts" setup>
import Button from '../../button/button.vue'
import ButtonGroup from '../button-group.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <ButtonGroup loop>
      <Button label="Inbox" />
      <Button label="Sent" />
      <Button label="Archive" />
    </ButtonGroup>
  </div>
</template>
