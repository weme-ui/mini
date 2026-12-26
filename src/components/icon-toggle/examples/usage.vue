<script lang="ts" setup>
import { ref } from 'vue'
import IconToggle from '../icon-toggle.vue'

const saved = ref(false)
</script>

<template>
  <div class="flex items-center gap-3">
    <button type="button" aria-label="Save invoice" @click="saved = !saved">
      <IconToggle
        :active="saved"
        default-icon="ri:bookmark-line"
        active-icon="ri:bookmark-fill"
        class="data-[active]:text-accent"
      />
    </button>
  </div>
</template>
