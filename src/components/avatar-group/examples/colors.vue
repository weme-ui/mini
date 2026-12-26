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
      <Avatar alt="A" />
      <Avatar alt="B" />
      <Avatar alt="C" />
    </AvatarGroup>
    <AvatarGroup color="accent">
      <Avatar alt="A" />
      <Avatar alt="B" color="error" />
      <Avatar alt="C" />
    </AvatarGroup>
  </div>
</template>
