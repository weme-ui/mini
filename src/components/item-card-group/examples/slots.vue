<script lang="ts" setup>
import Button from '~/components/button/button.vue'
import ItemCard from '~/components/item-card/item-card.vue'
import ItemCardGroup from '../item-card-group.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <ItemCardGroup class="w-full" title="待审合同">
      <template #header>
        <div class="flex items-center justify-between w-full">
          <span>待审合同</span>
          <Button size="sm" variant="ghost" label="全部" />
        </div>
      </template>
      <ItemCard
        icon="ri:file-list-3-line"
        title="供应商合同"
        description="法务上传了修订后的 PDF。"
      />
      <ItemCard icon="ri:file-list-3-line" title="场地租约" description="物业补了消防验收页。" />
    </ItemCardGroup>
  </div>
</template>
