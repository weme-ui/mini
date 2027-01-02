<script lang="ts" setup>
import Surface from '../surface.vue'

const variants = [
  { variant: 'default', title: '发票摘要', body: '当前结算周期的合计。' },
  { variant: 'soft', title: '审批队列', body: '有 3 笔打款在等财务处理。' },
  { variant: 'outline', title: '行内备注', body: '直接铺在页面上，没有自己的底色。' },
] as const
</script>

<template>
  <div class="w-full flex flex-col items-center gap-4">
    <Surface
      v-for="item in variants"
      :key="item.variant"
      :variant="item.variant"
      class="w-full rounded-lg p-6 flex flex-col gap-xs"
    >
      <h3 class="text-highlighted text-base font-semibold">
        {{ item.title }}
      </h3>
      <p class="text-sm text-default/80">
        {{ item.body }}
      </p>
    </Surface>
  </div>
</template>
