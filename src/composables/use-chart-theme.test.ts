import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { defineComponent } from 'vue'
import { provideChartTheme, useChartTheme } from './use-chart-theme'

const Probe = defineComponent({
  setup() {
    const { themes, registerTheme } = useChartTheme()
    registerTheme({ 'donut-background-color': 'var(--bg-muted)' })
    return { themes, registerTheme }
  },
  template: '<div />',
})

const Host = defineComponent({
  components: { Probe },
  setup() {
    return provideChartTheme()
  },
  template: '<Probe />',
})

describe('useChartTheme', () => {
  it('exports useChartTheme', () => {
    expect(typeof useChartTheme).toBe('function')
  })

  it('exports provideChartTheme', () => {
    expect(typeof provideChartTheme).toBe('function')
  })

  describe('given a provider', () => {
    it('includes shared defaults and registered chart theme', async () => {
      const wrapper = mount(Host)
      await wrapper.vm.$nextTick()

      const probe = wrapper.findComponent(Probe)
      expect(probe.vm.themes.color0).toBe('var(--accent-9)')
      expect(probe.vm.themes['scatter-fill-opacity']).toBe('1')
      expect(probe.vm.themes['donut-background-color']).toBe('var(--bg-muted)')
      wrapper.unmount()
    })

    it('skips registerTheme when the same keys and values are already present', async () => {
      const wrapper = mount(Host)
      await wrapper.vm.$nextTick()

      const probe = wrapper.findComponent(Probe)
      probe.vm.registerTheme({ 'donut-background-color': 'var(--bg-muted)' })
      expect(probe.vm.themes['donut-background-color']).toBe('var(--bg-muted)')
      wrapper.unmount()
    })
  })
})
