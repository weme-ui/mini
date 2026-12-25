<script lang="ts" setup>
import Avatar from '../../avatar/avatar.vue'
import AvatarGroup from '../avatar-group.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <AvatarGroup :max="3">
      <Avatar alt="A" />
      <Avatar alt="B" />
      <Avatar alt="C" />
      <Avatar alt="D" />
      <Avatar alt="E" />
    </AvatarGroup>
  </div>
</template>
