<script lang="ts" setup>
import Button from '~/components/button/button.vue'
import Empty from '../empty.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-full min-h-56">
    <Empty
      icon="ri:folder-open-line"
      title="This folder is empty"
      description="Upload contracts or move files from Drafts."
    >
      <Button label="Upload files" icon="ri:upload-2-line" />
    </Empty>
  </div>
</template>
