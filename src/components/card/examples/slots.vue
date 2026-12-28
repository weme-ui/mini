<script lang="ts" setup>
import Button from '~/components/button/button.vue'
import IconTile from '~/components/icon-tile/icon-tile.vue'
import Card from '../card.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <Card class="w-full">
      <template #icon>
        <IconTile icon="ri:file-list-3-line" size="sm" variant="soft" color="info" />
      </template>
      <template #title>供应商合同</template>
      <template #description>法务上传了修订后的 PDF。</template>
      <template #actions>
        <Button size="xs" variant="ghost" label="历史" />
      </template>
      <template #content>第 4.2 条现将滞纳金上限定为每月 1.5%。</template>
      <template #footer>
        <Button size="sm" label="批准" color="accent" />
        <Button size="sm" variant="outline" label="要求修改" />
      </template>
    </Card>
  </div>
</template>
