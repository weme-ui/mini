<script lang="ts" setup>
import { ref } from 'vue'
import IconToggle from '../icon-toggle.vue'

const pinned = ref(false)
const collapsed = ref(false)
const expanded = ref(false)
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <button type="button" aria-label="置顶发票" @click="pinned = !pinned">
      <IconToggle
        :active="pinned"
        default-icon="ri:pushpin-line"
        active-icon="ri:pushpin-fill"
        class="data-[active]:text-accent"
      />
    </button>

    <button type="button" aria-label="上一张发票" @click="collapsed = !collapsed">
      <IconToggle :active="collapsed" motion="backward" default-icon="ri:arrow-left-s-line" />
    </button>

    <button type="button" aria-label="下一张发票" @click="expanded = !expanded">
      <IconToggle :active="expanded" motion="forward" default-icon="ri:arrow-right-s-line" />
    </button>
  </div>
</template>
