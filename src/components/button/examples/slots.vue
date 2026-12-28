<script lang="ts" setup>
import Icon from '~/components/icon/icon.vue'
import Button from '../button.vue'
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <Button>
      <template #icon>
        <Icon name="ri:file-excel-2-line" class="size-4" />
      </template>
      下载 CSV
    </Button>

    <Button loading label="同步账本">
      <template #loading-icon>
        <Icon name="ri:refresh-line" class="size-4 animate-spin" />
      </template>
      <template #loading-label>正在同步账本…</template>
    </Button>
  </div>
</template>
