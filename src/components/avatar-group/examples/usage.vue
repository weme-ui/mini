<script lang="ts" setup>
import Avatar from '../../avatar/avatar.vue'
import AvatarGroup from '../avatar-group.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <AvatarGroup>
      <Avatar alt="LC" />
      <Avatar alt="AM" />
      <Avatar alt="JR" />
    </AvatarGroup>
    <span class="text-sm text-muted">Reviewing INV-2048</span>
  </div>
</template>
