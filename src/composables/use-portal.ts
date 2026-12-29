import type { Ref } from 'vue'
import { injectConfigProviderContext } from 'reka-ui'
import { computed } from 'vue'

export interface UsePortalOptions {
  to?: string | HTMLElement
  disabled?: boolean
  defer?: boolean
  forceMount?: boolean
}

export function usePortal(portal: Ref<string | HTMLElement | undefined>) {
  const context = injectConfigProviderContext({})

  const target = computed(() => portal.value ?? context.teleportTo?.value ?? 'body')

  return computed(() => ({
    to: target.value,
  }))
}
