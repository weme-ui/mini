<script lang="ts" setup>
import Separator from '../separator.vue'

const positions = ['start', 'center', 'end'] as const
</script>

<template>
  <div class="flex flex-col gap-3 w-48">
    <Separator
      v-for="labelPosition in positions"
      :key="labelPosition"
      label="OR"
      :label-position="labelPosition"
    />
  </div>
</template>
