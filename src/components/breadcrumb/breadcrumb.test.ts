import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import { createMemoryHistory, createRouter } from 'vue-router'
import { useBreadcrumbStyle } from './breadcrumb.style'
import Breadcrumb from './breadcrumb.vue'

const items = [
  { label: 'Home', to: '/docs' },
  { label: 'Docs', to: '/docs' },
  { label: 'Breadcrumb' },
]

function createTestRouter() {
  return createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', component: { template: '<div />' } },
      { path: '/docs', component: { template: '<div />' } },
    ],
  })
}

async function mountBreadcrumb(
  props: Record<string, unknown> = {},
  options: { attachTo?: HTMLElement } = {},
) {
  const router = createTestRouter()
  await router.push('/')
  await router.isReady()
  return mount(Breadcrumb, {
    attachTo: options.attachTo,
    props: {
      items,
      ...props,
    } as any,
    global: {
      plugins: [router],
    },
  })
}

describe('breadcrumb', () => {
  it('applies the default label type, root, list, item, icon, and separator classes', () => {
    const ui = useBreadcrumbStyle({})
    expect(ui.root()).toContain('text-subtle')
    expect(ui.root()).toContain('flex-(~ y-center)')
    expect(ui.root()).toContain('gap-md')
    expect(ui.list()).toContain('list-none')
    expect(ui.list()).toContain('flex-(~ y-center)')
    expect(ui.item()).toContain('[&>[data-slot=breadcrumb-item]]:(flex flex-y-center gap-sm)')
    expect(ui.icon()).toContain('size-4')
    expect(ui.icon()).toContain('text-muted')
    expect(ui.separator()).toContain('text-muted')
  })

  it('applies active item and icon variants, and the link type', () => {
    expect(useBreadcrumbStyle({}).item({ active: true })).toContain(
      '[&>[data-slot=breadcrumb-item]]:(text-highlighted font-medium)',
    )
    expect(useBreadcrumbStyle({}).item({ active: false })).not.toContain('text-highlighted')
    expect(useBreadcrumbStyle({}).icon({ active: true })).toContain('text-highlighted')
    expect(useBreadcrumbStyle({}).icon({ active: false })).toContain('text-muted')
    expect(useBreadcrumbStyle({ type: 'link' }).item()).toContain(
      '[&>[data-slot=breadcrumb-item]]:gap-sm',
    )
    expect(useBreadcrumbStyle({ type: 'link' }).item()).not.toContain('flex-y-center gap-sm')
  })

  describe('given a default breadcrumb', () => {
    it('renders list items, separators, data-slot, and has no accessibility violations', async () => {
      const wrapper = await mountBreadcrumb({}, { attachTo: document.body })

      expect(wrapper.element.tagName).toBe('DIV')
      expect(wrapper.attributes('data-slot')).toBe('breadcrumb')
      expect(wrapper.classes()).toContain('text-subtle')
      expect(wrapper.attributes('class')).toContain('flex-(~ y-center)')
      expect(wrapper.find('ul').classes()).toContain('list-none')
      expect(wrapper.find('ul').attributes('class')).toContain('flex-(~ y-center)')
      expect(wrapper.findAll('li')[0]?.attributes('class')).toContain(
        '[&>[data-slot=breadcrumb-item]]:(flex flex-y-center gap-sm)',
      )
      expect(wrapper.findAll('li')[2]?.attributes('class')).toContain(
        '[&>[data-slot=breadcrumb-item]]:(text-highlighted font-medium)',
      )
      expect(wrapper.find('span[class*="text-muted"]').exists()).toBe(true)
      expect(wrapper.findAll('li')).toHaveLength(3)
      expect(wrapper.findAll('[data-slot="breadcrumb-item"]')).toHaveLength(3)
      expect(wrapper.findAll('a')).toHaveLength(2)
      expect(wrapper.findAll('a')[0]?.attributes('href')).toBe('/docs')
      expect(wrapper.findAll('li')[2]?.attributes('data-active')).toBe('')
      expect(wrapper.findAll('li')[0]?.attributes('data-active')).toBeUndefined()
      expect(wrapper.text()).toContain('Home')
      expect(wrapper.text()).toContain('/')
      expect(wrapper.text()).toContain('Breadcrumb')
      expect(await axe(wrapper.element)).toHaveNoViolations()
      wrapper.unmount()
    })

    it('drops later items that reuse a label', async () => {
      const wrapper = await mountBreadcrumb({
        items: [{ label: 'Home', to: '/docs' }, { label: 'Home' }, { label: 'Breadcrumb' }],
      })

      expect(wrapper.findAll('li')).toHaveLength(2)
      expect(wrapper.text()).toContain('Home')
      expect(wrapper.text()).toContain('Breadcrumb')
      wrapper.unmount()
    })

    it('puts class on the root', async () => {
      const wrapper = await mountBreadcrumb({ class: 'is-extra' })

      expect(wrapper.classes()).toContain('is-extra')
      wrapper.unmount()
    })

    it('renders as the given element', async () => {
      const wrapper = await mountBreadcrumb({ as: 'nav' })

      expect(wrapper.element.tagName).toBe('NAV')
      wrapper.unmount()
    })
  })

  describe('given a custom separator', () => {
    it('renders the separator text', async () => {
      const wrapper = await mountBreadcrumb({ separator: '>' })

      expect(wrapper.text()).toContain('>')
      expect(wrapper.text()).not.toContain('/')
      wrapper.unmount()
    })

    it('renders the separator icon instead of text', async () => {
      const wrapper = await mountBreadcrumb({ separatorIcon: 'ri:arrow-right-s-line' })

      expect(wrapper.findAll('[data-slot="icon"]').length).toBeGreaterThan(0)
      expect(wrapper.find('[data-slot="icon"]').classes()).toContain('text-muted')
      expect(wrapper.text()).not.toContain('/')
      wrapper.unmount()
    })
  })

  describe('given item icons', () => {
    it('renders an icon for each item that has one', async () => {
      const wrapper = await mountBreadcrumb({
        items: [
          { label: 'Home', icon: 'ri:home-line', to: '/docs' },
          { label: 'Breadcrumb', icon: 'ri:more-line' },
        ],
      })

      const icons = wrapper.findAll('[data-slot="icon"]')
      expect(icons).toHaveLength(2)
      expect(icons[0]?.classes()).toContain('size-4')
      expect(icons[0]?.classes()).toContain('text-muted')
      expect(icons[1]?.classes()).toContain('size-4')
      expect(icons[1]?.classes()).toContain('text-highlighted')
      wrapper.unmount()
    })
  })
})
