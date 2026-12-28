<script lang="ts" setup>
import Button from '~/components/button/button.vue'
import IconStack from '~/components/icon-stack/icon-stack.vue'
import Link from '~/components/link/link.vue'
import Empty from '../empty.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-full min-h-64">
    <Empty>
      <template #media>
        <IconStack icon="ri:plug-line" size="lg" aria-label="已断开" />
      </template>
      <template #title>财务系统已断开</template>
      <template #description>
        重新连接 Xero，导入昨天的银行流水。
        <Link to="/mini/components" label="阅读设置指南" variant="underline" />
      </template>
      <Button label="重新连接" color="accent" />
    </Empty>
  </div>
</template>
