<script lang="ts" setup>
import Icon from '~/components/icon/icon.vue'
import Alert from '../alert.vue'

const alerts = [
  {
    color: 'default',
    icon: 'ri:draft-line',
    title: '草稿已保存',
    description: '发票草稿会先存在本地，发布前不会发出。',
  },
  {
    color: 'accent',
    icon: 'ri:chat-3-line',
    title: '新评论',
    description: '林晨在第四季度预测上留了备注。',
  },
  {
    color: 'neutral',
    icon: 'ri:inbox-archive-line',
    title: '只读归档',
    description: '此项目已归档。恢复后才能再次编辑。',
  },
  {
    color: 'info',
    icon: 'ri:download-line',
    title: '导出已就绪',
    description: '3 月发票的 CSV 可以下载了。',
  },
  {
    color: 'success',
    icon: 'ri:checkbox-circle-line',
    title: '打款已发出',
    description: '¥12,480.00 已转入结算账户。',
  },
  {
    color: 'warning',
    icon: 'ri:group-line',
    title: '席位已满',
    description: '邀请更多成员前请先升级套餐。',
  },
  {
    color: 'error',
    icon: 'ri:webhook-line',
    title: 'Webhook 失败',
    description: '结算接口连续三次返回 502。',
  },
] as const

const variants = ['solid', 'soft', 'outline', 'inverted'] as const
</script>

<template>
  <div class="flex flex-col gap-3 w-full">
    <template v-for="variant in variants">
      <div class="text-(xs subtle) flex-(~ y-center) gap-sm font-medium uppercase py-md">
        <Icon name="ri:stack-fill" class="text-default size-4" /> {{ variant }}
      </div>
      <Alert
        v-for="alert in alerts"
        :key="alert.color"
        :icon="alert.icon"
        :variant="variant"
        :color="alert.color"
        :title="alert.title"
        :description="alert.description"
      />
    </template>
  </div>
</template>
