<script lang="ts" setup>
import IconStack from '../icon-stack.vue'
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <IconStack icon="ri:inbox-line" aria-label="Inbox" />
    <IconStack icon="ri:inbox-line" content-x="62%" content-y="50%" aria-label="Inbox shifted" />
  </div>
</template>
