<script lang="ts" setup>
import Button from '~/components/button/button.vue'
import Card from '../card.vue'
</script>

<template>
  <div class="flex items-stretch gap-3 w-full">
    <Card
      class="w-full"
      icon="ri:bank-card-line"
      title="3 月结算"
      description="打款安排在 3 月 31 日。"
    >
      <template #actions>
        <Button variant="outline" size="sm" label="下载" />
      </template>

      <template #content> 扣除手续费后净额 ¥48,210.00。本批次共 126 张发票。 </template>

      <template #footer>
        <Button color="accent" size="sm" label="查看发票" />
      </template>
    </Card>
  </div>
</template>
