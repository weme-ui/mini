<script lang="ts" setup>
import { ref } from 'vue'
import IconToggle from '../icon-toggle.vue'

const like = ref(false)
const backward = ref(false)
const forward = ref(false)
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <button type="button" @click="like = !like">
      <IconToggle
        :active="like"
        default-icon="ri:heart-line"
        active-icon="ri:heart-fill"
        aria-label="Heart"
        class="data-[active]:text-ruby"
      />
    </button>

    <button type="button" @click="backward = !backward">
      <IconToggle
        :active="backward"
        motion="backward"
        default-icon="mingcute:left-line"
        aria-label="Backward"
      />
    </button>

    <button type="button" @click="forward = !forward">
      <IconToggle
        :active="forward"
        motion="forward"
        default-icon="mingcute:right-line"
        aria-label="Forward"
      />
    </button>
  </div>
</template>
