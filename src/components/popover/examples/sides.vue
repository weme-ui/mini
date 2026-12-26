<script lang="ts" setup>
import Button from '~/components/button/button.vue'
import Popover from '../popover.vue'

const sides = ['top', 'right', 'bottom', 'left'] as const
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <Popover v-for="side in sides" :key="side" as-child :side="side">
      <Button :label="side" />
      <template #content>
        <div class="p-3 text-sm">Side {{ side }}</div>
      </template>
    </Popover>
  </div>
</template>
