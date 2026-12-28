<script lang="ts" setup>
import Button from '../button.vue'

const variants = ['solid', 'soft', 'outline', 'ghost', 'plain', 'inverted'] as const
const actions = [
  { color: 'default', label: '保存' },
  { color: 'accent', label: '付款' },
  { color: 'neutral', label: '暂缓' },
  { color: 'info', label: '同步' },
  { color: 'success', label: '已付' },
  { color: 'warning', label: '重试' },
  { color: 'error', label: '作废' },
] as const
</script>

<template>
  <div class="grid grid-cols-7 gap-3 place-items-center">
    <template v-for="variant in variants" :key="variant">
      <Button
        v-for="action in actions"
        :key="action.color"
        :label="action.label"
        :color="action.color"
        :variant="variant"
      />
    </template>
  </div>
</template>
