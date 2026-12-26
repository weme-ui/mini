<script lang="ts" setup>
import Button from '~/components/button/button.vue'
import Popover from '../popover.vue'

const aligns = ['start', 'center', 'end'] as const
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <Popover v-for="align in aligns" :key="align" as-child :align="align">
      <Button :label="align" />
      <template #content>
        <div class="p-3 text-sm">Align {{ align }}</div>
      </template>
    </Popover>
  </div>
</template>
