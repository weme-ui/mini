<script lang="ts" setup>
import Avatar from '../../avatar/avatar.vue'
import AvatarGroup from '../avatar-group.vue'

const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <AvatarGroup v-for="size in sizes" :key="size" :size="size">
      <Avatar alt="LC" />
      <Avatar alt="AM" />
      <Avatar alt="JR" />
    </AvatarGroup>
  </div>
</template>
