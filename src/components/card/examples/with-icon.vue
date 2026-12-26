<script lang="ts" setup>
import Card from '../card.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <Card
      class="w-full"
      icon="ri:shield-check-line"
      title="SOC 2 report"
      description="Available to workspace admins."
    >
      <template #content>Last audit closed on 12 Jan. Next review is scheduled for July.</template>
    </Card>
  </div>
</template>
