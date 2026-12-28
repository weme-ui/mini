<script lang="ts" setup>
import Avatar from '../../avatar/avatar.vue'
import AvatarGroup from '../avatar-group.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <AvatarGroup>
      <Avatar alt="林" />
      <Avatar alt="安" />
      <Avatar alt="江" />
    </AvatarGroup>
    <span class="text-sm text-muted">正在审核 INV-2048</span>
  </div>
</template>
