<script lang="ts" setup>
import Avatar from '~/components/avatar/avatar.vue'
import Badge from '~/components/badge/badge.vue'
import Float from '../float.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <div class="relative">
      <Avatar alt="LC" size="lg" />
      <Float>
        <Badge label="3" color="error" size="xs" />
      </Float>
    </div>
  </div>
</template>
