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
      <template #title>Vendor contract</template>
      <template #description>Legal uploaded a revised PDF.</template>
      <template #actions>
        <Button size="xs" variant="ghost" label="History" />
      </template>
      <template #content>Clause 4.2 now caps late fees at 1.5% per month.</template>
      <template #footer>
        <Button size="sm" label="Approve" color="accent" />
        <Button size="sm" variant="outline" label="Request changes" />
      </template>
    </Card>
  </div>
</template>
