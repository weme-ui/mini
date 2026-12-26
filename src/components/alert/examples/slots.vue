<script lang="ts" setup>
import Avatar from '~/components/avatar/avatar.vue'
import Badge from '~/components/badge/badge.vue'
import Link from '~/components/link/link.vue'
import Alert from '../alert.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <Alert class="w-full" color="accent" variant="soft">
      <template #start>
        <div class="pb-sm">
          <Avatar alt="LC" color="inverted" size="sm" />
        </div>
      </template>

      <template #title>Lin Chen mentioned you</template>

      <template #description>
        Review the
        <Link to="/mini/components" label="Q4 forecast" color="warning" variant="underline" />
        before Friday’s close.
      </template>

      <template #end>
        <Badge label="New" variant="soft" color="warning" size="sm" />
      </template>
    </Alert>
  </div>
</template>
