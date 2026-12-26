<script lang="ts" setup>
import Button from '~/components/button/button.vue'
import IconStack from '~/components/icon-stack/icon-stack.vue'
import Link from '~/components/link/link.vue'
import Empty from '../empty.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-full min-h-64">
    <Empty>
      <template #media>
        <IconStack icon="ri:plug-line" size="lg" aria-label="Disconnected" />
      </template>
      <template #title>Accounting is disconnected</template>
      <template #description>
        Reconnect Xero to import yesterday’s bank feed.
        <Link to="/mini/components" label="Read the setup guide" variant="underline" />
      </template>
      <Button label="Reconnect" color="accent" />
    </Empty>
  </div>
</template>
