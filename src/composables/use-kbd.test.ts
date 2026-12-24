import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { defineComponent } from 'vue'
import { kbdKeysMap, useKbd } from './use-kbd'

const Probe = defineComponent({
  setup() {
    return useKbd()
  },
  template: '<div />',
})

describe('useKbd', () => {
  it('exports kbdKeysMap and useKbd', () => {
    expect(typeof useKbd).toBe('function')
    expect(kbdKeysMap.enter).toBe('↵')
    expect(kbdKeysMap.command).toBe('⌘')
  })

  describe('given a mounted consumer', () => {
    it('maps named keys, uppercases unknown keys, and splits underscores', async () => {
      const wrapper = mount(Probe, { attachTo: document.body })
      await wrapper.vm.$nextTick()

      expect(wrapper.vm.getKbdKey()).toEqual([])
      expect(wrapper.vm.getKbdKey('enter')).toEqual(['↵'])
      expect(wrapper.vm.getKbdKey('k')).toEqual(['K'])
      expect(wrapper.vm.getKbdKey('shift_k')).toEqual(['⇧', 'K'])
      wrapper.unmount()
    })
  })
})
