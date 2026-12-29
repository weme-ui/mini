<script lang="ts" setup>
import Button from '~/components/button/button.vue'
import IconTile from '~/components/icon-tile/icon-tile.vue'
import ItemCard from '../item-card.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <ItemCard class="w-full">
      <template #media>
        <IconTile icon="ri:file-list-3-line" variant="soft" color="info" />
      </template>
      <template #title>供应商合同</template>
      <template #description>法务上传了修订后的 PDF。</template>
      <template #action>
        <Button size="sm" variant="ghost" color="info" label="下载" />
      </template>
    </ItemCard>
  </div>
</template>
