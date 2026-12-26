<script lang="ts" setup>
import Icon from '~/components/icon/icon.vue'
import Avatar from '../../avatar/avatar.vue'
import AvatarGroup from '../avatar-group.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <AvatarGroup icon="ri:building-line">
      <Avatar>
        <template #icon>
          <Icon name="ri:building-line" class="size-4" />
        </template>
      </Avatar>
      <Avatar>
        <template #icon>
          <Icon name="ri:building-line" class="size-4" />
        </template>
      </Avatar>
      <Avatar alt="LC" />
    </AvatarGroup>
    <span class="text-sm text-muted">Vendor accounts without photos</span>
  </div>
</template>
