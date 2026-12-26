<script lang="ts" setup>
import Button from '../../button/button.vue'
import ButtonGroup from '../button-group.vue'
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <ButtonGroup separator>
      <Button label="Approve" />
      <Button label="Request changes" />
      <Button label="Reject" />
    </ButtonGroup>

    <ButtonGroup orientation="vertical" separator>
      <Button label="Move to inbox" />
      <Button label="Snooze" />
      <Button label="Archive" />
    </ButtonGroup>
  </div>
</template>
