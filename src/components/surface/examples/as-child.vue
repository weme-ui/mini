<script lang="ts" setup>
import Surface from '../surface.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <Surface as-child variant="elevated">
      <article class="w-full rounded-lg p-6">
        <h3 class="text-base text-highlighted font-semibold">供应商资料</h3>
        <p class="text-sm text-muted">在客户页以 article 渲染。</p>
      </article>
    </Surface>
  </div>
</template>
