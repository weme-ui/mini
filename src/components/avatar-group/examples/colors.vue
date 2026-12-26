<script lang="ts" setup>
import Avatar from '../../avatar/avatar.vue'
import AvatarGroup from '../avatar-group.vue'

const colors = [
  'default',
  'accent',
  'neutral',
  'info',
  'success',
  'warning',
  'error',
  'inverted',
] as const
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <AvatarGroup v-for="color in colors" :key="color" :color="color">
      <Avatar alt="LC" />
      <Avatar alt="AM" />
      <Avatar alt="JR" />
    </AvatarGroup>
    <AvatarGroup color="accent">
      <Avatar alt="LC" />
      <Avatar alt="AM" color="error" />
      <Avatar alt="JR" />
    </AvatarGroup>
  </div>
</template>
