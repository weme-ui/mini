<script lang="ts" setup>
import Badge from '~/components/badge/badge.vue'
import IconTile from '~/components/icon-tile/icon-tile.vue'
import Card from '../card.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <Card class="w-full">
      <template #header>
        <IconTile icon="ri:file-list-3-line" variant="soft" color="warning" />
        <div class="flex-1">
          <p class="text-sm font-medium text-highlighted">Vendor contract</p>
          <p class="text-xs text-muted">Waiting on finance sign-off.</p>
        </div>
        <Badge label="Needs review" color="warning" size="sm" variant="soft" />
      </template>
      <template #content>Clause 4.2 now caps late fees at 1.5% per month.</template>
    </Card>
  </div>
</template>
