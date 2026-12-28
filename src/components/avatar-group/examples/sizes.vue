<script lang="ts" setup>
import Avatar from '../../avatar/avatar.vue'
import AvatarGroup from '../avatar-group.vue'

const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <AvatarGroup v-for="size in sizes" :key="size" :size="size">
      <Avatar alt="林" />
      <Avatar alt="安" />
      <Avatar alt="江" />
    </AvatarGroup>
  </div>
</template>
