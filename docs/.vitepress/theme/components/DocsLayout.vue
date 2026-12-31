<script lang="ts" setup>
import { useData } from 'vitepress'
import { computed } from 'vue'
import ConfigProvider from '~/components/config-provider/config-provider.vue'
import ThemeProvider from '~/components/theme-provider/theme-provider.vue'

const { isDark } = useData()
const mode = computed(() => (isDark.value ? 'dark' : 'light'))
</script>

<template>
  <ConfigProvider>
    <ThemeProvider theme="mini" :mode="mode">
      <slot />
    </ThemeProvider>
  </ConfigProvider>
</template>
