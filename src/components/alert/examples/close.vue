<script lang="ts" setup>
import Button from '~/components/button/button.vue'
import Alert from '../alert.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <Alert
      class="w-full"
      dismissible
      status="warning"
      title="Trial ends in 3 days"
      description="Add a payment method to keep automations running."
    >
      <template #close>
        <Button
          size="xs"
          variant="ghost"
          square
          icon="ri:close-line"
          aria-label="Dismiss trial reminder"
        />
      </template>
    </Alert>
  </div>
</template>
