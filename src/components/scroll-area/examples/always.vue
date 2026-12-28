<script lang="ts" setup>
import ScrollArea from '../scroll-area.vue'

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
</script>

<template>
  <div class="flex items-center gap-3">
    <ScrollArea type="always" class="h-48 w-72 rounded-lg border border-default">
      <div class="flex flex-col gap-2 p-3">
        <div v-for="event in events" :key="event" class="rounded bg-muted px-3 py-2 text-sm">
          {{ event }}
        </div>
      </div>
    </ScrollArea>
  </div>
</template>
