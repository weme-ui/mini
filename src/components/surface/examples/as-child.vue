<script lang="ts" setup>
import Surface from '../surface.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <Surface as-child variant="elevated">
      <article class="w-full rounded-lg p-6">
        <h3 class="text-base text-highlighted font-semibold">Vendor profile</h3>
        <p class="text-sm text-muted">Rendered as an article for the customer page.</p>
      </article>
    </Surface>
  </div>
</template>
