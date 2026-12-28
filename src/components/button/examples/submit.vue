<script lang="ts" setup>
import Button from '../button.vue'
</script>

<template>
  <form class="flex items-center gap-3" @submit.prevent>
    <Button type="submit" label="创建发票" color="accent" />
    <Button type="reset" variant="outline" label="清空表单" />
  </form>
</template>
