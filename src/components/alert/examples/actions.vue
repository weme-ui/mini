<script lang="ts" setup>
import Button from '~/components/button/button.vue'
import Alert from '../alert.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <Alert
      class="w-full"
      status="error"
      title="导入失败"
      description="有 12 行因税号列为空被跳过。"
      variant="outline"
    >
      <template #actions>
        <Button size="xs" variant="soft" color="error" label="下载" />
      </template>
    </Alert>
  </div>
</template>
