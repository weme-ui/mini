import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import { createMemoryHistory, createRouter } from 'vue-router'
import { useItemCardStyle } from './item-card.style'
import ItemCard from './item-card.vue'

function createTestRouter() {
  return createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', component: { template: '<div />' } },
      { path: '/docs', component: { template: '<div />' } },
    ],
  })
}

async function mountItemCard(options: Parameters<typeof mount<typeof ItemCard>>[1] = {}) {
  const router = createTestRouter()
  await router.push('/')
  await router.isReady()
  return mount(ItemCard, {
    ...options,
    global: {
      ...options.global,
      plugins: [router, ...(options.global?.plugins ?? [])],
    },
  })
}

describe('item-card', () => {
  it('applies default slot classes', () => {
    const ui = useItemCardStyle({})
    expect(ui.root()).toContain('relative')
    expect(ui.root()).toContain('flex-(~ y-center)')
    expect(ui.root()).toContain('gap-md')
    expect(ui.root()).toContain('rounded-lg')
    expect(ui.root()).toContain('px-xl')
    expect(ui.root()).toContain('py-lg')
    expect(ui.root()).toContain('text-sm')
    expect(ui.media()).toContain('rounded-inherit')
    expect(ui.content()).toContain('flex-(~ col 1)')
    expect(ui.content()).toContain('gap-xs')
    expect(ui.title()).toContain('text-highlighted')
    expect(ui.title()).toContain('font-medium')
    expect(ui.description()).toContain('text-(xs subtle)')
    expect(ui.description()).toContain('leading-none')
    expect(ui.action()).toContain('z-raised')
  })

  it('applies variant slots', () => {
    expect(useItemCardStyle({ variant: 'default' }).root()).toContain('gradient-border-vertical')
    expect(useItemCardStyle({ variant: 'default' }).root()).toContain(
      'gradient-content-item-card-bg',
    )
    expect(useItemCardStyle({ variant: 'soft' }).root()).toContain('gradient-border-vertical')
    expect(useItemCardStyle({ variant: 'soft' }).root()).toContain(
      'gradient-content-item-card-soft',
    )
    expect(useItemCardStyle({ variant: 'outline' }).root()).toContain('b-(~ default)')
    expect(useItemCardStyle({ variant: 'ghost' }).root()).toContain('rounded-lg')
    expect(useItemCardStyle({ variant: 'ghost' }).root()).not.toContain('gradient-border-vertical')
  })

  describe('given an item card with title and description', () => {
    it('renders a div, data-slot, copy, aria, and has no accessibility violations', async () => {
      const wrapper = mount(ItemCard, {
        attachTo: document.body,
        props: { title: 'INV-2048', description: '林晨 · 待收款' },
      })

      expect(wrapper.element.tagName).toBe('DIV')
      expect(wrapper.attributes('data-slot')).toBe('item-card')
      expect(wrapper.get('h3').text()).toBe('INV-2048')
      expect(wrapper.get('p').text()).toBe('林晨 · 待收款')
      expect(wrapper.attributes('aria-labelledby')).toBe(wrapper.get('h3').attributes('id'))
      expect(wrapper.attributes('aria-describedby')).toBe(wrapper.get('p').attributes('id'))
      expect(wrapper.classes()).toContain('rounded-lg')
      expect(wrapper.classes()).toContain('px-xl')
      expect(wrapper.classes()).toContain('relative')
      expect(await axe(wrapper.element)).toHaveNoViolations()
      wrapper.unmount()
    })

    it('puts class on the root', () => {
      const wrapper = mount(ItemCard, {
        props: { title: 'INV-2048', class: 'is-extra' },
      })

      expect(wrapper.classes()).toContain('is-extra')
      wrapper.unmount()
    })
  })

  describe('given an item card with icon', () => {
    it('renders an icon tile for a string icon', () => {
      const wrapper = mount(ItemCard, {
        props: { icon: 'ri:bill-line', title: 'INV-2048' },
      })

      const tile = wrapper.find('[data-slot="icon-tile"]')
      expect(tile.exists()).toBe(true)
      expect(tile.classes()).toContain('size-10')
      expect(tile.classes()).toContain('bg-muted')
      expect(wrapper.find('[data-slot="icon"]').attributes('data-icon')).toBe('ri:bill-line')
      wrapper.unmount()
    })

    it('passes IconTile props through', () => {
      const wrapper = mount(ItemCard, {
        props: {
          icon: { icon: 'ri:user-line', variant: 'soft', size: 'sm' },
          title: '周宁',
        },
      })

      const tile = wrapper.find('[data-slot="icon-tile"]')
      expect(tile.exists()).toBe(true)
      expect(tile.classes()).toContain('size-8')
      expect(wrapper.find('[data-slot="icon"]').attributes('data-icon')).toBe('ri:user-line')
      wrapper.unmount()
    })
  })

  describe('given an item card with to', () => {
    it('renders LinkOverlay', async () => {
      const wrapper = await mountItemCard({
        props: { title: 'INV-2048', to: '/docs', target: '_blank', rel: 'noreferrer' },
      })

      const overlay = wrapper.find('[data-slot="link-overlay"]')
      expect(overlay.exists()).toBe(true)
      expect(overlay.element.tagName).toBe('A')
      expect(overlay.attributes('href')).toBe('/docs')
      expect(overlay.attributes('target')).toBe('_blank')
      expect(overlay.attributes('rel')).toBe('noreferrer')
      wrapper.unmount()
    })

    it('lets the overlay slot replace the default link', async () => {
      const wrapper = await mountItemCard({
        props: { title: 'INV-2048', to: '/docs' },
        slots: {
          overlay: '<a href="/docs" aria-label="打开 INV-2048" />',
        },
      })

      const overlay = wrapper.find('[data-slot="link-overlay"]')
      expect(overlay.exists()).toBe(true)
      expect(overlay.attributes('aria-label')).toBe('打开 INV-2048')
      wrapper.unmount()
    })
  })

  describe('given item card slots', () => {
    it('renders media, title, description, default, and action slots', () => {
      const wrapper = mount(ItemCard, {
        slots: {
          media: 'Media',
          title: 'Title slot',
          description: 'Description slot',
          action: 'Action',
        },
      })

      expect(wrapper.text()).toContain('Media')
      expect(wrapper.text()).toContain('Title slot')
      expect(wrapper.text()).toContain('Description slot')
      expect(wrapper.text()).toContain('Action')
      wrapper.unmount()
    })

    it('lets the default slot replace title and description', () => {
      const wrapper = mount(ItemCard, {
        props: { title: 'INV-2048', description: '林晨 · 待收款' },
        slots: { default: '自定义内容' },
      })

      expect(wrapper.text()).toContain('自定义内容')
      expect(wrapper.find('h3').exists()).toBe(false)
      expect(wrapper.find('p').exists()).toBe(false)
      wrapper.unmount()
    })

    it('lets the media slot replace the icon', () => {
      const wrapper = mount(ItemCard, {
        props: { icon: 'ri:bill-line', title: 'INV-2048' },
        slots: { media: 'Custom media' },
      })

      expect(wrapper.text()).toContain('Custom media')
      expect(wrapper.find('[data-slot="icon-tile"]').exists()).toBe(false)
      wrapper.unmount()
    })
  })
})
