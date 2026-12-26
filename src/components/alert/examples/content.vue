<script lang="ts" setup>
import Kbd from '~/components/kbd/kbd.vue'
import Alert from '../alert.vue'
</script>

<template>
  <div class="flex items-center gap-3 w-full">
    <Alert class="w-full" status="info" title="Search invoices">
      <template #content>
        <p class="text-sm">
          Press
          <span class="flex-(inline y-center) gap-xs px-xs">
            <Kbd value="meta" size="sm" />
            <Kbd value="k" size="sm" />
          </span>
          to jump to an invoice number, customer, or tax ID.
        </p>
      </template>
    </Alert>
  </div>
</template>
