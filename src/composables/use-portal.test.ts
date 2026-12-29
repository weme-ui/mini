import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { defineComponent, ref } from 'vue'
import { usePortal } from './use-portal'

const Probe = defineComponent({
  setup() {
    const empty = usePortal(ref<string | HTMLElement | undefined>())
    const named = usePortal(ref('#invoice-root'))
    return { empty, named }
  },
  template: '<div />',
})

describe('usePortal', () => {
  it('exports usePortal', () => {
    expect(typeof usePortal).toBe('function')
  })

  describe('given a mounted consumer', () => {
    it('falls back to body, and uses the portal ref when it has a value', async () => {
      const wrapper = mount(Probe, { attachTo: document.body })
      await wrapper.vm.$nextTick()

      expect(wrapper.vm.empty.to).toBe('body')
      expect(wrapper.vm.named.to).toBe('#invoice-root')
      wrapper.unmount()
    })
  })
})
