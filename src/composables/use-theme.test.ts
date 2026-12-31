import { mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { defineComponent } from 'vue'
import { useTheme } from './use-theme'

const Probe = defineComponent({
  setup() {
    return useTheme()
  },
  template: '<div />',
})

describe('useTheme', () => {
  beforeEach(() => {
    localStorage.removeItem('weme-theme-preferences')
  })

  afterEach(() => {
    localStorage.removeItem('weme-theme-preferences')
  })

  it('exports useTheme', () => {
    expect(typeof useTheme).toBe('function')
  })

  describe('given a mounted consumer', () => {
    it('returns stored defaults and updates through setters', async () => {
      const wrapper = mount(Probe, { attachTo: document.body })
      await wrapper.vm.$nextTick()

      expect(wrapper.vm.theme).toBe('default')
      expect(wrapper.vm.mode).toBe('auto')
      expect(wrapper.vm.radius).toBe('md')
      expect(wrapper.vm.scaling).toBe('100%')
      expect(wrapper.vm.accent).toBe('puerto')
      expect(wrapper.vm.neutral).toBe('iron')

      wrapper.vm.setTheme('mini')
      wrapper.vm.setMode('dark')
      wrapper.vm.setRadius('lg')
      wrapper.vm.setScaling('110%')
      wrapper.vm.setAccent('blue')
      wrapper.vm.setNeutral('slate')
      await wrapper.vm.$nextTick()

      expect(wrapper.vm.theme).toBe('mini')
      expect(wrapper.vm.mode).toBe('dark')
      expect(wrapper.vm.radius).toBe('lg')
      expect(wrapper.vm.scaling).toBe('110%')
      expect(wrapper.vm.accent).toBe('blue')
      expect(wrapper.vm.neutral).toBe('slate')
      wrapper.unmount()
    })

    it('keeps module defaults after a previous consumer mutates preferences', async () => {
      const first = mount(Probe, { attachTo: document.body })
      await first.vm.$nextTick()
      first.vm.setRadius('lg')
      first.vm.setScaling('110%')
      first.vm.setAccent('blue')
      first.vm.setNeutral('slate')
      await first.vm.$nextTick()
      first.unmount()

      localStorage.removeItem('weme-theme-preferences')

      const second = mount(Probe, { attachTo: document.body })
      await second.vm.$nextTick()

      expect(second.vm.radius).toBe('md')
      expect(second.vm.scaling).toBe('100%')
      expect(second.vm.accent).toBe('puerto')
      expect(second.vm.neutral).toBe('iron')
      second.unmount()
    })

    it('resolves theme colors', async () => {
      const wrapper = mount(Probe, { attachTo: document.body })
      await wrapper.vm.$nextTick()

      expect(wrapper.vm.getThemeColor('default')).toBeUndefined()
      expect(wrapper.vm.getThemeColor('#fff')).toBe('#fff')
      expect(wrapper.vm.getThemeColor('puerto')).toBe('var(--puerto-9)')
      wrapper.unmount()
    })
  })
})
