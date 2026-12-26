<script lang="ts" setup>
import Button from '../button.vue'
</script>

<template>
  <form class="flex items-center gap-3" @submit.prevent>
    <Button type="submit" label="Create invoice" color="accent" />
    <Button type="reset" variant="outline" label="Clear form" />
  </form>
</template>
