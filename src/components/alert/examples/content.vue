<script lang="ts" setup>
import Kbd from '~/components/kbd/kbd.vue'
import Alert from '../alert.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <Alert class="w-full" status="info" title="搜索发票">
      <template #content>
        <p class="text-sm">
          按下
          <span class="flex-(inline y-center) gap-xs px-xs">
            <Kbd value="meta" size="sm" />
            <Kbd value="k" size="sm" />
          </span>
          即可按发票号、客户或税号跳转。
        </p>
      </template>
    </Alert>
  </div>
</template>
