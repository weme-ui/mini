import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import { defineComponent, h } from 'vue'
import TabsContent from './tabs-content.vue'
import { useTabsStyle } from './tabs.style'
import Tabs from './tabs.vue'

const TabsFixture = defineComponent({
  props: {
    variant: { type: String, default: undefined },
    side: { type: String, default: undefined },
    size: { type: String, default: undefined },
    defaultValue: { type: String, default: 'invoices' },
  },
  setup(props, { slots }) {
    return () =>
      h(
        Tabs,
        {
          defaultValue: props.defaultValue,
          variant: props.variant as any,
          side: props.side as any,
          size: props.size as any,
        },
        {
          default: () => [
            h(TabsContent, { value: 'invoices', label: 'Invoices' }, () => 'Invoice list'),
            h(
              TabsContent,
              { value: 'settlements', label: 'Settlements' },
              () => 'March settlement',
            ),
            h(
              TabsContent,
              { value: 'archive', label: 'Archive', disabled: true },
              () => 'Archived invoices',
            ),
          ],
          ...slots,
        },
      )
  },
})

describe('tabs', () => {
  it('applies base slot classes', () => {
    const ui = useTabsStyle({})
    expect(ui.root()).toContain('flex')
    expect(ui.wrapper()).toContain('flex')
    expect(ui.list()).toContain('relative')
    expect(ui.list()).toContain('flex')
    expect(ui.indicator()).toContain('absolute')
    expect(ui.indicator()).toContain('z-raised')
    expect(ui.trigger()).toContain('text-subtle')
    expect(ui.trigger()).toContain('data-[active]:font-medium')
    expect(ui.trigger()).toContain('disabled:is-disabled')
    expect(ui.label()).toContain('text-nowrap')
    expect(ui.actions()).toContain('justify-end')
    expect(ui.content()).toContain('flex-1')
  })

  it('applies size variants', () => {
    expect(useTabsStyle({ size: 'sm' }).root()).toContain('text-xs')
    expect(useTabsStyle({ size: 'sm' }).trigger()).toContain('px-sm')
    expect(useTabsStyle({ size: 'md' }).root()).toContain('text-sm')
    expect(useTabsStyle({ size: 'md' }).trigger()).toContain('px-md')
    expect(useTabsStyle({ size: 'lg' }).root()).toContain('text-base')
    expect(useTabsStyle({ size: 'lg' }).trigger()).toContain('px-lg')
    expect(useTabsStyle({ variant: 'line', size: 'sm' }).trigger()).toContain('h-6')
    expect(useTabsStyle({ variant: 'line', size: 'md' }).trigger()).toContain('h-8')
    expect(useTabsStyle({ variant: 'line', size: 'lg' }).trigger()).toContain('h-10')
    expect(useTabsStyle({ variant: 'pill', size: 'md' }).trigger()).toContain('h-6')
  })

  it('applies variant, side, radius, and animate axes', () => {
    expect(useTabsStyle({ variant: 'line', side: 'top' }).indicator()).toContain('bg-inverted')
    expect(useTabsStyle({ variant: 'line', side: 'top' }).indicator()).toContain('h-0.5')
    expect(useTabsStyle({ variant: 'pill' }).trigger()).toContain('data-[active]:text-inverted')
    expect(useTabsStyle({ variant: 'pill', radius: 'full' }).indicator()).toContain('rounded-full')
    expect(useTabsStyle({ variant: 'capsule' }).list()).toContain('bg-muted')
    expect(useTabsStyle({ variant: 'capsule', radius: 'md' }).list()).toContain('rounded-md')
    expect(useTabsStyle({ side: 'top' }).root()).toContain('flex-col')
    expect(useTabsStyle({ side: 'left' }).root()).toContain('flex-row')
    expect(useTabsStyle({ side: 'left' }).list()).toContain('flex-col')
    expect(useTabsStyle({ animate: true }).indicator()).toContain('transition-transform')
  })

  describe('given tabs', () => {
    it('renders triggers, data-slot, default size, and has no accessibility violations', async () => {
      const wrapper = mount(TabsFixture, {
        attachTo: document.body,
      })

      expect(wrapper.attributes('data-slot')).toBe('tabs')
      expect(wrapper.classes()).toContain('text-sm')
      expect(wrapper.classes()).toContain('flex-col')
      expect(wrapper.get('[role="tablist"]').attributes('role')).toBe('tablist')
      const tabs = wrapper.findAll('[role="tab"]')
      expect(tabs).toHaveLength(3)
      expect(tabs[0]?.text()).toContain('Invoices')
      expect(tabs[0]?.attributes('aria-selected')).toBe('true')
      expect(wrapper.text()).toContain('Invoice list')
      expect(wrapper.findAll('[role="tabpanel"]')).toHaveLength(1)
      expect(await axe(wrapper.element)).toHaveNoViolations()
      wrapper.unmount()
    })

    it('puts class on the root', () => {
      const wrapper = mount(Tabs, {
        props: { class: 'is-extra', defaultValue: 'invoices' },
        slots: {
          default: () => h(TabsContent, { value: 'invoices', label: 'Invoices' }, () => 'Body'),
        },
      })

      expect(wrapper.classes()).toContain('is-extra')
      wrapper.unmount()
    })

    it('switches content when another trigger is clicked', async () => {
      const wrapper = mount(TabsFixture, {
        attachTo: document.body,
      })

      await wrapper.findAll('[role="tab"]')[1]?.trigger('mousedown')
      expect(wrapper.findAll('[role="tab"]')[1]?.attributes('aria-selected')).toBe('true')
      expect(wrapper.text()).toContain('March settlement')
      wrapper.unmount()
    })

    it('marks a disabled child trigger as disabled', () => {
      const wrapper = mount(TabsFixture)

      const archive = wrapper.findAll('[role="tab"]')[2]
      expect(archive?.attributes('disabled')).toBeDefined()
      wrapper.unmount()
    })

    it('keeps inactive panels mounted when animate is false', async () => {
      const wrapper = mount(Tabs, {
        attachTo: document.body,
        props: { animate: false, defaultValue: 'invoices' },
        slots: {
          default: () => [
            h(TabsContent, { value: 'invoices', label: 'Invoices' }, () => 'Invoice list'),
            h(
              TabsContent,
              { value: 'settlements', label: 'Settlements' },
              () => 'March settlement',
            ),
          ],
        },
      })

      expect(wrapper.findAll('[role="tabpanel"]')).toHaveLength(2)
      await wrapper.findAll('[role="tab"]')[1]?.trigger('mousedown')
      expect(wrapper.findAll('[role="tab"]')[1]?.attributes('aria-selected')).toBe('true')
      expect(wrapper.text()).toContain('March settlement')
      wrapper.unmount()
    })

    it('renders the actions slot', () => {
      const wrapper = mount(TabsFixture, {
        slots: {
          actions: () => 'Export',
        },
      })

      expect(wrapper.text()).toContain('Export')
      wrapper.unmount()
    })
  })
})
