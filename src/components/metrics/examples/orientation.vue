<script lang="ts" setup>
import ProgressBar from '../../progress-bar/progress-bar.vue'
import Metrics from '../metrics.vue'
</script>

<template>
  <div class="w-full flex flex-col gap-3">
    <Metrics class="w-full" title="待结算" description="财务还没打款。" orientation="horizontal">
      <template #value>¥36,200.00</template>
      <template #trend>8 笔</template>
    </Metrics>

    <Metrics class="w-full" title="逾期发票" description="超过账期还没付。" orientation="vertical">
      <template #value>¥4,180.00</template>
      <template #trend>
        <ProgressBar color="info" :model-value="64" class="w-full" />
      </template>
    </Metrics>
  </div>
</template>
