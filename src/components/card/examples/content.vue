<script lang="ts" setup>
import Image from '~/components/image/image.vue'
import Card from '../card.vue'

const cover =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 160 96'%3E%3Crect fill='%234b5563' width='160' height='96'/%3E%3Ccircle cx='128' cy='28' r='12' fill='%23e5e7eb'/%3E%3Cpath d='M0 96 L48 40 L88 72 L120 52 L160 96 Z' fill='%239ca3af'/%3E%3C/svg%3E"
</script>

<template>
  <div class="flex flex-col gap-8">
    <div class="flex items-center gap-3 w-full">
      <Card class="w-full" title="办公室租约" description="签署副本已存入文件。">
        <template #start>
          <Image :src="cover" width="150" height="100" class="rounded-lg" aria-label="办公楼外观" />
        </template>
        <template #content>续约通知会在 9 月 1 日前 60 天发出。</template>
        <template #footer>7 天后到期。</template>
      </Card>
    </div>

    <div class="flex flex-col items-center gap-3 w-full">
      <Card class="w-full" title="仓库照片" description="用于运单预览。" orientation="horizontal">
        <template #end>
          <Image :src="cover" width="128" height="128" class="rounded-lg" aria-label="仓库" />
        </template>
        <template #content>装卸口有变动时请更换图片。</template>
        <template #footer>昨天更新。</template>
      </Card>
    </div>
  </div>
</template>
