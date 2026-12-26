<script lang="ts" setup>
import Avatar from '../../avatar/avatar.vue'
import AvatarGroup from '../avatar-group.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <AvatarGroup :max="3">
      <Avatar alt="LC" />
      <Avatar alt="AM" />
      <Avatar alt="JR" />
      <Avatar alt="SK" />
      <Avatar alt="PW" />
    </AvatarGroup>
  </div>
</template>
