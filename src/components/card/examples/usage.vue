<script lang="ts" setup>
import Button from '~/components/button/button.vue'
import Icon from '~/components/icon/icon.vue'
import Surface from '~/components/surface/surface.vue'
import Card from '../card.vue'
</script>

<template>
  <div class="flex items-center items-stretch gap-3 w-full">
    <Card
      icon="ri:information-line"
      title="Team"
      description="People working on this project."
      class="w-full"
    >
      <template #content>The default card variant for most use cases</template>

      <template #actions>
        <Button variant="outline" size="sm">Details</Button>
      </template>

      <template #footer>
        <Surface
          variant="elevated"
          class="flex-(~ y-center) gap-sm px-md py-sm rounded-md text-subtle w-full"
        >
          <Icon name="ri:arrow-right-double-line" class="text-muted" />
          <span class="text-sm">Create prompts to generate text, images, and more</span>
        </Surface>
      </template>
    </Card>
  </div>
</template>
