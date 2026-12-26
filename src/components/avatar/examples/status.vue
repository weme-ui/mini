<script lang="ts" setup>
import Chip from '~/components/chip/chip.vue'
import Float from '~/components/float/float.vue'
import Avatar from '../avatar.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <Avatar alt="LC" size="lg">
      <Float placement="bottom-right" offset="2px">
        <Chip variant="success" animate aria-label="Online" />
      </Float>
    </Avatar>
  </div>
</template>
