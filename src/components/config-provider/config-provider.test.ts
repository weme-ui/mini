import { mount } from '@vue/test-utils'
import { injectConfigProviderContext, injectTooltipProviderContext } from 'reka-ui'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import { defineComponent, h } from 'vue'
import ConfigProvider from './config-provider.vue'

const ConfigProbe = defineComponent({
  setup() {
    const config = injectConfigProviderContext({} as any)!
    return () =>
      h('div', {
        'data-dir': config.dir?.value,
        'data-locale': config.locale?.value,
        'data-scroll-body': config.scrollBody?.value === true ? 'true' : 'false',
        'data-teleport-to':
          typeof config.teleportTo?.value === 'string' ? config.teleportTo.value : '',
        'data-has-use-id': typeof config.useId === 'function' ? 'true' : 'false',
      })
  },
})

const TooltipProbe = defineComponent({
  setup() {
    const tooltip = injectTooltipProviderContext({} as any)!
    return () =>
      h('div', {
        'data-delay': String(tooltip.delayDuration?.value ?? ''),
      })
  },
})

describe('config-provider', () => {
  describe('given a default config provider', () => {
    it('renders the default slot and has no accessibility violations', async () => {
      const wrapper = mount(ConfigProvider, {
        attachTo: document.body,
        slots: { default: '<button type="button">Save</button>' },
      })

      expect(wrapper.text()).toContain('Save')
      expect(await axe(wrapper.element)).toHaveNoViolations()
      wrapper.unmount()
    })

    it('provides default dir, locale, scrollBody, teleportTo, and useId', () => {
      const wrapper = mount(ConfigProvider, {
        slots: { default: () => h(ConfigProbe) },
      })

      const probe = wrapper.get('div')
      expect(probe.attributes('data-dir')).toBe('ltr')
      expect(probe.attributes('data-locale')).toBe('en')
      expect(probe.attributes('data-scroll-body')).toBe('true')
      expect(probe.attributes('data-teleport-to')).toBe('body')
      expect(probe.attributes('data-has-use-id')).toBe('true')
      wrapper.unmount()
    })

    it('provides default tooltip delay values', () => {
      const wrapper = mount(ConfigProvider, {
        slots: { default: () => h(TooltipProbe) },
      })

      expect(wrapper.get('div').attributes('data-delay')).toBe('700')
      wrapper.unmount()
    })
  })

  describe('given a config provider with dir and tooltip', () => {
    it('provides the given dir', () => {
      const wrapper = mount(ConfigProvider, {
        props: { dir: 'rtl' },
        slots: { default: () => h(ConfigProbe) },
      })

      expect(wrapper.get('div').attributes('data-dir')).toBe('rtl')
      wrapper.unmount()
    })

    it('provides tooltip delayDuration', () => {
      const wrapper = mount(ConfigProvider, {
        props: { tooltip: { delayDuration: 0 } },
        slots: { default: () => h(TooltipProbe) },
      })

      expect(wrapper.get('div').attributes('data-delay')).toBe('0')
      wrapper.unmount()
    })
  })
})
