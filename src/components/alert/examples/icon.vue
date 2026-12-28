<script lang="ts" setup>
import Icon from '~/components/icon/icon.vue'
import Alert from '../alert.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <Alert
      class="w-full"
      title="需要双重验证"
      description="添加身份验证器之前，财务导出保持锁定。"
      variant="soft"
    >
      <template #icon>
        <Icon name="ri:shield-keyhole-line" class="size-5 text-warning" />
      </template>
    </Alert>
  </div>
</template>
