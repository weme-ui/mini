<script lang="ts" setup>
import { ref } from 'vue'
import IconToggle from '../icon-toggle.vue'

const active = ref(false)
</script>

<template>
  <div class="flex items-center gap-3">
    <button type="button" @click="active = !active">
      <IconToggle
        :active="active"
        default-icon="ri:heart-line"
        active-icon="ri:heart-fill"
        aria-label="Heart"
        class="data-[active]:text-accent"
      />
    </button>
  </div>
</template>
