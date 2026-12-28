<script lang="ts" setup>
import Card from '../card.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <Card
      class="w-full"
      icon="ri:shield-check-line"
      title="SOC 2 报告"
      description="工作区管理员可查看。"
    >
      <template #content>上次审计于 1 月 12 日结束。下次复核安排在 7 月。</template>
    </Card>
  </div>
</template>
