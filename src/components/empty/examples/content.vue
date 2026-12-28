<script lang="ts" setup>
import Button from '~/components/button/button.vue'
import Empty from '../empty.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-full min-h-56">
    <Empty
      icon="ri:folder-open-line"
      title="这个文件夹是空的"
      description="上传合同，或从草稿箱移入文件。"
    >
      <Button label="上传文件" icon="ri:upload-2-line" />
    </Empty>
  </div>
</template>
