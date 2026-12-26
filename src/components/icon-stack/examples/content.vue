<script lang="ts" setup>
import Icon from '~/components/icon/icon.vue'
import IconStack from '../icon-stack.vue'
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <IconStack aria-label="Paid invoices">
      <Icon name="ri:checkbox-circle-line" class="size-4" />
    </IconStack>
    <IconStack
      icon="ri:inbox-archive-line"
      content-x="62%"
      content-y="50%"
      aria-label="Archive shifted"
    />
  </div>
</template>
