<script lang="ts" setup>
import Icon from '~/components/icon/icon.vue'
import Alert from '../alert.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <Alert
      class="w-full"
      title="Two-factor required"
      description="Finance exports stay locked until an authenticator is added."
      variant="soft"
    >
      <template #icon>
        <Icon name="ri:shield-keyhole-line" class="size-5 text-warning" />
      </template>
    </Alert>
  </div>
</template>
