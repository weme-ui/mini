<script lang="ts" setup>
import Avatar from '~/components/avatar/avatar.vue'
import Badge from '~/components/badge/badge.vue'
import Link from '~/components/link/link.vue'
import Alert from '../alert.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <Alert class="w-full" color="accent" variant="soft">
      <template #start>
        <div class="pb-sm">
          <Avatar alt="林" color="inverted" size="sm" />
        </div>
      </template>

      <template #title>林晨提到了你</template>

      <template #description>
        请在周五关账前审阅
        <Link to="/mini/components" label="第四季度预测" color="warning" variant="underline" />
        。
      </template>

      <template #end>
        <Badge label="新" variant="soft" color="warning" size="sm" />
      </template>
    </Alert>
  </div>
</template>
