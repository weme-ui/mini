<script lang="ts" setup>
import Avatar from '../avatar.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <Avatar src="/missing-avatar.png" alt="林晨">
      <template #fallback>林</template>
    </Avatar>
  </div>
</template>
