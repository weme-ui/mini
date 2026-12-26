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
      icon="ri:team-line"
      title="Finance team"
      description="People who can approve payouts."
    >
      <template #content>Three reviewers are online.</template>
      <template #footer>
        <Button color="accent" size="sm" label="Manage access" />
      </template>
    </Card>
  </div>
</template>
