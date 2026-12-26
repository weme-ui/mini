<script lang="ts" setup>
import Button from '~/components/button/button.vue'
import Alert from '../alert.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <Alert
      class="w-full"
      status="error"
      title="Import failed"
      description="12 rows were skipped because the tax ID column was empty."
      variant="outline"
    >
      <template #actions>
        <Button size="xs" variant="soft" color="error" label="Download" />
      </template>
    </Alert>
  </div>
</template>
