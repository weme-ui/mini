<script lang="ts" setup>
import ItemCard from '../item-card.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <ItemCard
      class="w-full"
      icon="ri:file-list-3-line"
      title="供应商合同"
      description="法务上传了修订后的 PDF。"
      to="/mini/components"
    >
      <template #overlay>
        <a href="/mini/components" aria-label="打开供应商合同" />
      </template>
    </ItemCard>
  </div>
</template>
