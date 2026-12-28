<script lang="ts" setup>
import '../../scroll-fade.css'

const events = [
  '09:12  INV-2048 已标记为已付',
  '09:18  已创建打款批次',
  '09:41  Webhook 重试成功',
  '10:02  林晨批准了 INV-2051',
  '10:16  已更新北风贸易的税号',
  '10:44  已向远航物流发送提醒',
  '11:05  INV-1988 已退款',
  '11:27  3 月发票导出已就绪',
]
const tags = ['已付', '逾期', '草稿', '已退款', '争议中', '已归档', '税务暂扣', '手工']
</script>

<template>
  <div class="flex flex-wrap items-center gap-3">
    <div class="scroll-fade-y h-48 w-72 overflow-auto rounded-lg border border-default">
      <div class="flex flex-col gap-2 p-3">
        <div v-for="event in events" :key="event" class="rounded bg-muted px-3 py-2 text-sm">
          {{ event }}
        </div>
      </div>
    </div>

    <div class="scroll-fade-x h-16 w-72 overflow-auto rounded-lg border border-default">
      <div class="flex w-max gap-2 p-3">
        <div v-for="tag in tags" :key="tag" class="shrink-0 rounded bg-muted px-3 py-2 text-sm">
          {{ tag }}
        </div>
      </div>
    </div>
  </div>
</template>
