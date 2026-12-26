<script lang="ts" setup>
import Avatar from '~/components/avatar/avatar.vue'
import Chip from '~/components/chip/chip.vue'
import Float from '../float.vue'
</script>

<template>
  <div class="flex flex-wrap gap-8 items-center">
    <div class="relative">
      <Avatar alt="LC" size="lg" />
      <Float placement="bottom-right" offset="0">
        <Chip variant="success" aria-label="Online" />
      </Float>
    </div>

    <div class="relative">
      <Avatar alt="AM" size="lg" />
      <Float placement="bottom-right" offset-x="4px" offset-y="2px">
        <Chip variant="warning" aria-label="Away" />
      </Float>
    </div>
  </div>
</template>
