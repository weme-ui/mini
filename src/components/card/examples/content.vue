<script lang="ts" setup>
import Image from '~/components/image/image.vue'
import Card from '../card.vue'
</script>

<template>
  <div class="flex flex-col gap-8">
    <div class="flex items-center gap-3 w-full">
      <Card title="Invite" description="Send a link to join this project.">
        <template #start>
          <Image src="https://placehold.co/150x100" alt="Invite" class="rounded-lg" />
        </template>
        <template #content> Anyone with the link can view. </template>
        <template #footer> Link expires in 7 days. </template>
      </Card>

      <Card title="Invite" description="Send a link to join this project.">
        <template #end>
          <Image src="https://placehold.co/150x100" alt="Invite" class="rounded-lg" />
        </template>
        <template #content> Anyone with the link can view. </template>
        <template #footer> Link expires in 7 days. </template>
      </Card>
    </div>

    <div class="flex flex-col items-center gap-3 w-full">
      <Card title="Invite" description="Send a link to join this project." orientation="horizontal">
        <template #start>
          <Image src="https://placehold.co/128x128" alt="Invite" class="rounded-lg" />
        </template>
        <template #content> Anyone with the link can view. </template>
        <template #footer> Link expires in 7 days. </template>
      </Card>

      <Card title="Invite" description="Send a link to join this project." orientation="horizontal">
        <template #end>
          <Image src="https://placehold.co/128x128" alt="Invite" class="rounded-lg" />
        </template>
        <template #content> Anyone with the link can view. </template>
        <template #footer> Link expires in 7 days. </template>
      </Card>
    </div>
  </div>
</template>
