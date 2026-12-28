<script lang="ts" setup>
import Avatar from '~/components/avatar/avatar.vue'
import Card from '../card.vue'
</script>

<template>
  <div class="flex flex-col gap-3 w-full">
    <Card class="w-full" orientation="horizontal" title="林晨" description="审批人 · 财务">
      <template #start>
        <Avatar alt="林" size="lg" class="m-md" />
      </template>
      <template #content>单笔打款不超过 ¥50,000 时可独自放行。</template>
    </Card>
  </div>
</template>
