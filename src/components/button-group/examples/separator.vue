<script lang="ts" setup>
import Button from '../../button/button.vue'
import ButtonGroup from '../button-group.vue'
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <ButtonGroup separator>
      <Button label="批准" />
      <Button label="要求修改" />
      <Button label="驳回" />
    </ButtonGroup>

    <ButtonGroup orientation="vertical" separator>
      <Button label="移回收件箱" />
      <Button label="稍后处理" />
      <Button label="归档" />
    </ButtonGroup>
  </div>
</template>
