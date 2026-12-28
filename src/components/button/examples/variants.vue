<script lang="ts" setup>
import Button from '../button.vue'

const actions = [
  { variant: 'solid', label: '批准打款' },
  { variant: 'soft', label: '保存草稿' },
  { variant: 'outline', label: '下载 PDF' },
  { variant: 'ghost', label: '查看历史' },
  { variant: 'plain', label: '稍后再说' },
  { variant: 'inverted', label: '升级套餐' },
] as const
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <Button
      v-for="action in actions"
      :key="action.variant"
      :label="action.label"
      :variant="action.variant"
    />
  </div>
</template>
