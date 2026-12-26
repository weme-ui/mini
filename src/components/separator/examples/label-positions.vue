<script lang="ts" setup>
import Separator from '../separator.vue'

const positions = ['start', 'center', 'end'] as const
</script>

<template>
  <div class="flex flex-col gap-3 w-64">
    <Separator
      v-for="labelPosition in positions"
      :key="labelPosition"
      label="Payment methods"
      :label-position="labelPosition"
    />
  </div>
</template>
