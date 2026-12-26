<script lang="ts" setup>
import Avatar from '../avatar.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <Avatar src="/missing-avatar.png" alt="Lin Chen">
      <template #fallback>LC</template>
    </Avatar>
  </div>
</template>
