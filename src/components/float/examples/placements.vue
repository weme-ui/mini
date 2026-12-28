<script lang="ts" setup>
import Avatar from '~/components/avatar/avatar.vue'
import Chip from '~/components/chip/chip.vue'
import Float from '../float.vue'

const placements = [
  'top-left',
  'top',
  'top-right',
  'left',
  'center',
  'right',
  'bottom-left',
  'bottom',
  'bottom-right',
] as const
</script>

<template>
  <div class="gap-6 grid grid-cols-3 justify-items-center">
    <div v-for="placement in placements" :key="placement" class="relative">
      <Avatar alt="林" size="lg" />
      <Float :placement="placement">
        <Chip variant="success" :aria-label="`林晨 ${placement}`" />
      </Float>
    </div>
  </div>
</template>
