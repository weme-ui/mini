<script lang="ts" setup>
import Surface from '../surface.vue'

const variants = [
  { variant: 'default', title: '发票摘要', body: '当前结算周期的合计。' },
  { variant: 'elevated', title: '审批队列', body: '有 3 笔打款在等财务处理。' },
  { variant: 'muted', title: '已归档客户', body: '恢复前不会出现在搜索结果里。' },
  { variant: 'inverted', title: '夜间对账', body: '当天最后一笔打款之后运行。' },
  { variant: 'none', title: '行内备注', body: '直接铺在页面上，没有自己的底色。' },
] as const
</script>

<template>
  <div class="w-full flex flex-col items-center gap-4">
    <Surface
      v-for="item in variants"
      :key="item.variant"
      :variant="item.variant"
      class="w-full rounded-lg p-6 flex flex-col gap-sm"
    >
      <h3
        class="text-base font-semibold"
        :class="item.variant === 'inverted' ? 'text-inverted' : 'text-highlighted'"
      >
        {{ item.title }}
      </h3>
      <p class="text-sm" :class="item.variant === 'inverted' ? 'text-inverted/80' : 'text-muted'">
        {{ item.body }}
      </p>
    </Surface>
  </div>
</template>
