import { flushPromises, mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'
import { defineComponent, h } from 'vue'
import { createMemoryHistory, createRouter } from 'vue-router'
import TabsNavItem from './tabs-nav-item.vue'
import { useTabsNavStyle } from './tabs-nav.style'
import TabsNav from './tabs-nav.vue'

function createTestRouter() {
  return createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', component: { template: '<div />' } },
      { path: '/invoices', component: { template: '<div />' } },
      { path: '/settlements', component: { template: '<div />' } },
      { path: '/archive', component: { template: '<div />' } },
    ],
  })
}

const TabsNavFixture = defineComponent({
  props: {
    variant: { type: String, default: undefined },
    orientation: { type: String, default: undefined },
    size: { type: String, default: undefined },
  },
  setup(props, { slots }) {
    return () =>
      h(
        TabsNav,
        {
          variant: props.variant as any,
          orientation: props.orientation as any,
          size: props.size as any,
        },
        {
          default: () => [
            h(TabsNavItem, { to: '/invoices', label: 'Invoices', active: true }),
            h(TabsNavItem, { to: '/settlements', label: 'Settlements' }),
            h(TabsNavItem, { to: '/archive', label: 'Archive', disabled: true }),
          ],
          ...slots,
        },
      )
  },
})

async function mountNav(component: any, options: Record<string, unknown> = {}, path = '/invoices') {
  const router = createTestRouter()
  await router.push(path)
  await router.isReady()
  const wrapper = mount(component, {
    ...options,
    global: {
      plugins: [router],
      ...(options.global as Record<string, unknown> | undefined),
    },
  })
  return { wrapper, router }
}

describe('tabs-nav', () => {
  it('inherits tabs style slots and variants', () => {
    const ui = useTabsNavStyle({})
    expect(ui.root()).toContain('flex')
    expect(ui.wrapper()).toContain('flex')
    expect(ui.list()).toContain('relative')
    expect(ui.indicator()).toContain('absolute')
    expect(ui.trigger()).toContain('data-[active]:font-medium')
    expect(useTabsNavStyle({ size: 'sm' }).root()).toContain('text-xs')
    expect(useTabsNavStyle({ variant: 'capsule' }).list()).toContain('bg-muted')
    expect(useTabsNavStyle({ side: 'left' }).root()).toContain('flex-row')
    expect(useTabsNavStyle({ side: 'top' }).root()).toContain('flex-col')
  })

  describe('given tabs nav', () => {
    it('renders links, data-slot, default size, and has no accessibility violations', async () => {
      const { wrapper } = await mountNav(TabsNavFixture, {
        attachTo: document.body,
        props: { 'aria-label': '发票导航' },
      })

      expect(wrapper.attributes('data-slot')).toBe('tabs-nav')
      expect(wrapper.element.tagName).toBe('NAV')
      expect(wrapper.classes()).toContain('text-sm')
      expect(wrapper.classes()).toContain('flex-col')
      const links = wrapper.findAll('a')
      expect(links).toHaveLength(3)
      expect(links[0]?.text()).toContain('Invoices')
      expect(links[0]?.attributes('href')).toBe('/invoices')
      expect(links[0]?.attributes('aria-current')).toBe('page')
      expect(links[0]?.attributes('data-active')).toBe('')
      expect(await axe(wrapper.element)).toHaveNoViolations()
      wrapper.unmount()
    })

    it('applies vertical orientation on the root', async () => {
      const { wrapper } = await mountNav(TabsNavFixture, {
        attachTo: document.body,
        props: { orientation: 'vertical', 'aria-label': '纵向发票导航' },
      })

      expect(wrapper.classes()).toContain('flex-row')
      expect(wrapper.attributes('aria-label')).toBe('纵向发票导航')
      expect(await axe(wrapper.element)).toHaveNoViolations()
      wrapper.unmount()
    })

    it('puts class on the root', async () => {
      const { wrapper } = await mountNav(TabsNav, {
        props: { class: 'is-extra' },
        slots: {
          default: () => h(TabsNavItem, { to: '/invoices', label: 'Invoices', active: true }),
        },
      })

      expect(wrapper.classes()).toContain('is-extra')
      wrapper.unmount()
    })

    it('marks the item with active', async () => {
      const { wrapper } = await mountNav(
        defineComponent({
          setup() {
            return () =>
              h(TabsNav, null, {
                default: () => [
                  h(TabsNavItem, { to: '/invoices', label: 'Invoices' }),
                  h(TabsNavItem, { to: '/settlements', label: 'Settlements', active: true }),
                ],
              })
          },
        }),
        {},
        '/invoices',
      )

      const links = wrapper.findAll('a')
      expect(links[1]?.attributes('aria-current')).toBe('page')
      expect(links[1]?.attributes('data-active')).toBe('')
      expect(links[0]?.attributes('aria-current')).toBeUndefined()
      wrapper.unmount()
    })

    it('navigates when another link is clicked', async () => {
      const { wrapper, router } = await mountNav(
        defineComponent({
          setup() {
            return () =>
              h(TabsNav, null, {
                default: () => [
                  h(TabsNavItem, { to: '/invoices', label: 'Invoices' }),
                  h(TabsNavItem, { to: '/settlements', label: 'Settlements' }),
                ],
              })
          },
        }),
      )

      await wrapper.findAll('a')[1]?.trigger('click', { button: 0 })
      await flushPromises()
      expect(router.currentRoute.value.path).toBe('/settlements')
      wrapper.unmount()
    })

    it('marks a disabled child link as disabled', async () => {
      const { wrapper, router } = await mountNav(TabsNavFixture, { attachTo: document.body })

      const archive = wrapper.findAll('a')[2]
      expect(archive?.attributes('aria-disabled')).toBe('true')
      expect(archive?.attributes('tabindex')).toBe('-1')
      expect(archive?.attributes('data-disabled')).toBe('')
      expect(archive?.text()).toContain('Archive')
      await archive?.trigger('click', { button: 0 })
      await flushPromises()
      expect(router.currentRoute.value.path).toBe('/invoices')
      expect(await axe(wrapper.element)).toHaveNoViolations()
      wrapper.unmount()
    })

    it('renders the trigger-end slot with the item props', async () => {
      const { wrapper } = await mountNav(TabsNavFixture, {
        slots: {
          'trigger-end': (slotProps: { label?: string }) => slotProps.label ?? '',
        },
      })

      expect(wrapper.findAll('a')[0]?.text()).toContain('Invoices')
      expect(wrapper.findAll('a')[1]?.text()).toContain('Settlements')
      wrapper.unmount()
    })

    it('renders the actions slot', async () => {
      const { wrapper } = await mountNav(TabsNavFixture, {
        slots: {
          actions: () => 'Export',
        },
      })

      expect(wrapper.text()).toContain('Export')
      wrapper.unmount()
    })

    it('does not invoke the default slot outside render', async () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
      const { wrapper } = await mountNav(TabsNavFixture)

      expect(warn.mock.calls.flat().join('\n')).not.toContain(
        'Slot "default" invoked outside of the render function',
      )
      warn.mockRestore()
      wrapper.unmount()
    })
  })
})
