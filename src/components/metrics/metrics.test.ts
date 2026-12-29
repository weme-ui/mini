import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import { useMetricsStyle } from './metrics.style'
import Metrics from './metrics.vue'

describe('metrics', () => {
  it('applies default slot classes', () => {
    const ui = useMetricsStyle({})
    expect(ui.root()).toBe(useMetricsStyle({ orientation: 'horizontal' }).root())
    expect(ui.root()).toContain('flex-(~ col)')
    expect(ui.root()).toContain('gap-md')
    expect(ui.root()).toContain('px-xl')
    expect(ui.root()).toContain('py-lg')
    expect(ui.root()).toContain('rounded-lg')
    expect(ui.header()).toContain('flex')
    expect(ui.header()).toContain('gap-sm')
    expect(ui.header()).toContain('select-none')
    expect(ui.icon()).toContain('size-4')
    expect(ui.overview()).toContain('flex-(~ 1 col)')
    expect(ui.overview()).toContain('gap-0.5')
    expect(ui.title()).toContain('text-(sm highlighted)')
    expect(ui.description()).toContain('text-(xs muted)')
    expect(ui.content()).toContain('flex')
    expect(ui.content()).toContain('items-start')
    expect(ui.value()).toContain('text-2xl')
    expect(ui.trend()).toContain('text-(xs subtle)')
    expect(ui.footer()).toContain('text-(xs subtle)')
  })

  it('applies orientation variants', () => {
    expect(useMetricsStyle({ orientation: 'horizontal' }).content()).toContain('justify-between')
    expect(useMetricsStyle({ orientation: 'vertical' }).content()).not.toContain('justify-between')
    expect(useMetricsStyle({ orientation: 'vertical' }).content()).toContain('flex-col')
    expect(useMetricsStyle({ orientation: 'vertical' }).content()).toContain('items-stretch')
    expect(useMetricsStyle({ orientation: 'vertical' }).trend()).toContain('pt-md')
  })

  describe('given a metrics block with title and description', () => {
    it('renders a div, data-slot, copy, aria, and has no accessibility violations', async () => {
      const wrapper = mount(Metrics, {
        attachTo: document.body,
        props: { title: '本月回款', description: '已入账，不含待清算。', value: 128430 },
      })

      expect(wrapper.element.tagName).toBe('DIV')
      expect(wrapper.attributes('data-slot')).toBe('metrics')
      expect(wrapper.get('h2').text()).toBe('本月回款')
      expect(wrapper.get('p').text()).toBe('已入账，不含待清算。')
      expect(wrapper.attributes('aria-labelledby')).toBe(wrapper.get('h2').attributes('id'))
      expect(wrapper.attributes('aria-describedby')).toBe(wrapper.get('p').attributes('id'))
      expect(wrapper.text()).toMatch(/128[,.\s]?430/)
      expect(wrapper.classes()).toContain('rounded-lg')
      expect(await axe(wrapper.element)).toHaveNoViolations()
      wrapper.unmount()
    })

    it('puts class on the root', () => {
      const wrapper = mount(Metrics, {
        props: { title: '本月回款', class: 'is-extra' },
      })

      expect(wrapper.classes()).toContain('is-extra')
      wrapper.unmount()
    })

    it('applies horizontal content alignment by default', () => {
      const wrapper = mount(Metrics, {
        props: { title: '待结算', value: 36200 },
      })

      expect(wrapper.html()).toContain('justify-between')
      wrapper.unmount()
    })

    it('stacks content and pads trend when orientation is vertical', () => {
      const wrapper = mount(Metrics, {
        props: { title: '逾期发票', orientation: 'vertical', value: 4180 },
        slots: { trend: '2 笔' },
      })

      expect(wrapper.html()).not.toContain('justify-between')
      expect(wrapper.html()).toContain('flex-col')
      expect(wrapper.html()).toContain('items-stretch')
      expect(wrapper.html()).toContain('pt-md')
      wrapper.unmount()
    })

    it('formats value with the given format options', () => {
      const wrapper = mount(Metrics, {
        props: {
          title: '本月回款',
          value: 128430,
          format: { style: 'currency', currency: 'CNY' },
        },
      })

      expect(wrapper.text()).toMatch(/128[,.\s]?430/)
      wrapper.unmount()
    })
  })

  describe('given metrics slots', () => {
    it('renders icon, title, description, action, value, trend, and footer slots', () => {
      const wrapper = mount(Metrics, {
        slots: {
          icon: 'Icon slot',
          title: 'Title slot',
          description: 'Description slot',
          action: 'Action',
          value: 'Value',
          trend: 'Trend',
          footer: 'Footer',
        },
      })

      expect(wrapper.text()).toContain('Icon slot')
      expect(wrapper.text()).toContain('Title slot')
      expect(wrapper.text()).toContain('Description slot')
      expect(wrapper.text()).toContain('Action')
      expect(wrapper.text()).toContain('Value')
      expect(wrapper.text()).toContain('Trend')
      expect(wrapper.text()).toContain('Footer')
      wrapper.unmount()
    })

    it('lets the icon slot replace the icon prop', () => {
      const wrapper = mount(Metrics, {
        props: { icon: 'ri:wallet-3-line', title: '可用余额' },
        slots: { icon: 'Custom icon' },
      })

      expect(wrapper.text()).toContain('Custom icon')
      expect(wrapper.find('[data-slot="icon"]').exists()).toBe(false)
      wrapper.unmount()
    })

    it('renders a string icon from the icon prop', () => {
      const wrapper = mount(Metrics, {
        props: { icon: 'ri:wallet-3-line', title: '可用余额' },
      })

      expect(wrapper.find('[data-slot="icon"]').exists()).toBe(true)
      wrapper.unmount()
    })

    it('lets the value slot replace the formatted value', () => {
      const wrapper = mount(Metrics, {
        props: { title: '本月回款', value: 128430 },
        slots: { value: '¥128,430.00' },
      })

      expect(wrapper.text()).toContain('¥128,430.00')
      wrapper.unmount()
    })
  })
})
