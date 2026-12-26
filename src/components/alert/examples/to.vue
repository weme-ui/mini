<script lang="ts" setup>
import Alert from '../alert.vue'
</script>

<template>
  <div class="flex flex-col gap-3 w-full">
    <Alert
      class="w-full"
      to="/mini/components"
      status="info"
      title="Release notes"
      description="See what changed in this week’s billing update."
    />
    <Alert
      class="w-full"
      to="https://status.example.com"
      target="_blank"
      rel="noreferrer"
      external-icon="ri:share-box-line"
      status="warning"
      title="Provider incident"
      description="Card payments are delayed. Open the status page for live updates."
    />
  </div>
</template>
