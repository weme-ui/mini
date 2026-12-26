<script lang="ts" setup>
import Image from '~/components/image/image.vue'
import Card from '../card.vue'

const cover =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 160 96'%3E%3Crect fill='%234b5563' width='160' height='96'/%3E%3Ccircle cx='128' cy='28' r='12' fill='%23e5e7eb'/%3E%3Cpath d='M0 96 L48 40 L88 72 L120 52 L160 96 Z' fill='%239ca3af'/%3E%3C/svg%3E"
</script>

<template>
  <div class="flex flex-col gap-8">
    <div class="flex items-center gap-3 w-full">
      <Card class="w-full" title="Office lease" description="Signed copy stored in Files.">
        <template #start>
          <Image
            :src="cover"
            width="150"
            height="100"
            class="rounded-lg"
            aria-label="Office exterior"
          />
        </template>
        <template #content>Renewal notice goes out 60 days before 1 Sep.</template>
        <template #footer>Expires in 7 days.</template>
      </Card>
    </div>

    <div class="flex flex-col items-center gap-3 w-full">
      <Card
        class="w-full"
        title="Warehouse photo"
        description="Used on the shipping label preview."
        orientation="horizontal"
      >
        <template #end>
          <Image :src="cover" width="128" height="128" class="rounded-lg" aria-label="Warehouse" />
        </template>
        <template #content>Replace the image if the loading dock changes.</template>
        <template #footer>Updated yesterday.</template>
      </Card>
    </div>
  </div>
</template>
