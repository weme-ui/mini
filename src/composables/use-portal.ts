import type { Ref } from 'vue'
import { injectConfigProviderContext } from 'reka-ui'
import { computed } from 'vue'

export function usePortal(portal: Ref<string | HTMLElement | undefined>) {
  const context = injectConfigProviderContext({})

  const target = computed(() => portal.value ?? context.teleportTo?.value ?? 'body')

  return computed(() => ({
    to: target.value,
  }))
}
