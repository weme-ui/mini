<script lang="ts" setup>
import Avatar from '../../avatar/avatar.vue'
import AvatarGroup from '../avatar-group.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <AvatarGroup :max="3">
      <Avatar alt="林" />
      <Avatar alt="安" />
      <Avatar alt="江" />
      <Avatar alt="沈" />
      <Avatar alt="裴" />
    </AvatarGroup>
  </div>
</template>
