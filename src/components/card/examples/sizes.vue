<script lang="ts" setup>
import Button from '~/components/button/button.vue'
import Card from '../card.vue'

const sizes = ['sm', 'md', 'lg'] as const
</script>

<template>
  <div class="flex flex-col gap-6 items-stretch w-full">
    <Card
      v-for="size in sizes"
      :key="size"
      :size="size"
      icon="ri:information-line"
      title="Team"
      description="People working on this project."
    >
      <template #content> Three members online. </template>
      <template #footer>
        <Button color="accent" size="sm">Accept</Button>
      </template>
    </Card>
  </div>
</template>
