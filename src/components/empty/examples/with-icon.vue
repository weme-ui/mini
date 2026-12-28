<script lang="ts" setup>
import Empty from '../empty.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-full min-h-48">
    <Empty
      :icon="{ icon: 'ri:search-line', variant: 'soft', color: 'neutral', size: 'lg' }"
      title="没有匹配的客户"
      description="试试公司名、税号或结算邮箱。"
    />
  </div>
</template>
