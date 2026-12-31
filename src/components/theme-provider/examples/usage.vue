<script lang="ts" setup>
import Button from '../../button/button.vue'
import ThemeProvider from '../theme-provider.vue'
</script>

<template>
  <div class="flex items-center gap-3">
    <ThemeProvider theme="mini">
      <Button label="保存发票" />
    </ThemeProvider>
  </div>
</template>
