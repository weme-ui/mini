<script lang="ts" setup>
import Avatar from '~/components/avatar/avatar.vue'
import Card from '../card.vue'
</script>

<template>
  <div class="flex flex-col gap-3 w-full">
    <Card class="w-full" orientation="horizontal" title="Lin Chen" description="Approver · Finance">
      <template #start>
        <Avatar alt="LC" size="lg" class="m-md" />
      </template>
      <template #content>Can release payouts up to ¥50,000 without a second signature.</template>
    </Card>
  </div>
</template>
