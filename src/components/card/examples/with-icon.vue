<script lang="ts" setup>
import Card from '../card.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <Card icon="ri:group-line" title="Team" description="People working on this project.">
      <template #content> Three members online. </template>
    </Card>
  </div>
</template>
