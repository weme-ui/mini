<script lang="ts" setup>
import Badge from '~/components/badge/badge.vue'
import ScrollArea from '../scroll-area.vue'

const tags = ['已付', '逾期', '草稿', '已退款', '争议中', '已归档', '税务暂扣', '手工']
</script>

<template>
  <div class="flex items-center gap-3">
    <ScrollArea orientation="horizontal" class="h-16 w-72 rounded-lg border border-default">
      <div class="flex w-max gap-2 p-3">
        <Badge v-for="tag in tags" :key="tag" :label="tag" variant="soft" />
      </div>
    </ScrollArea>
  </div>
</template>
