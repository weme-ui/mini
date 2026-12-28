<script lang="ts" setup>
import Button from '~/components/button/button.vue'
import Card from '../card.vue'

const sizes = ['sm', 'md', 'lg'] as const
</script>

<template>
  <div class="flex flex-col gap-6 items-stretch w-full">
    <Card
      v-for="size in sizes"
      :key="size"
      :size="size"
      icon="ri:team-line"
      title="财务团队"
      description="可以审批打款的成员。"
    >
      <template #content>目前有 3 位审核人在线。</template>
      <template #footer>
        <Button color="accent" size="sm" label="管理权限" />
      </template>
    </Card>
  </div>
</template>
