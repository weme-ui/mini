import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { defineComponent } from 'vue'
import { useNumberFormatter } from './use-number-formatter'

const Probe = defineComponent({
  setup() {
    const percent = useNumberFormatter({ style: 'percent' })
    const decimal = useNumberFormatter({ style: 'decimal' })
    return { percent, decimal }
  },
  template: '<div />',
})

describe('useNumberFormatter', () => {
  it('exports useNumberFormatter', () => {
    expect(typeof useNumberFormatter).toBe('function')
  })

  describe('given a mounted consumer', () => {
    it('formats numbers with the given options', async () => {
      const wrapper = mount(Probe, { attachTo: document.body })
      await wrapper.vm.$nextTick()

      expect(wrapper.vm.percent.format(0.64)).toMatch(/64/)
      expect(wrapper.vm.decimal.format(128)).toBe('128')
      wrapper.unmount()
    })
  })
})
