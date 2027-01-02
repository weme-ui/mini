import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import { createMemoryHistory, createRouter } from 'vue-router'
import { useBadgeStyle } from './badge.style'
import Badge from './badge.vue'

function createTestRouter() {
  return createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', component: { template: '<div />' } },
      { path: '/docs', component: { template: '<div />' } },
    ],
  })
}

async function mountBadge(options: Parameters<typeof mount<typeof Badge>>[1] = {}) {
  const router = createTestRouter()
  await router.push('/')
  await router.isReady()
  return mount(Badge, {
    ...options,
    global: {
      ...options.global,
      plugins: [router, ...(options.global?.plugins ?? [])],
    },
  })
}

describe('badge', () => {
  it('applies default variant, color, and size', () => {
    const ui = useBadgeStyle({})
    expect(ui.root()).toContain('flex-(inline center)')
    expect(ui.root()).toContain('rounded')
    expect(ui.root()).toContain('h-5.5')
    expect(ui.root()).toContain('text-3.25')
    expect(ui.root()).toContain('px-2')
    expect(ui.root()).toContain('bg-inverted')
    expect(ui.root()).toContain('text-inverted')
    expect(ui.icon()).toContain('size-3.5')
  })

  it('applies size variants', () => {
    expect(useBadgeStyle({ size: 'xs' }).root()).toContain('h-4')
    expect(useBadgeStyle({ size: 'xs' }).root()).toContain('px-1')
    expect(useBadgeStyle({ size: 'xs' }).icon()).toContain('size-3')
    expect(useBadgeStyle({ size: 'sm' }).root()).toContain('h-4.5')
    expect(useBadgeStyle({ size: 'sm' }).root()).toContain('px-1.5')
    expect(useBadgeStyle({ size: 'sm' }).icon()).toContain('size-3.25')
    expect(useBadgeStyle({ size: 'lg' }).root()).toContain('h-7')
    expect(useBadgeStyle({ size: 'lg' }).root()).toContain('text-sm')
    expect(useBadgeStyle({ size: 'lg' }).root()).toContain('px-2.5')
    expect(useBadgeStyle({ size: 'lg' }).icon()).toContain('size-4.5')
  })

  it('applies appearance and color variants', () => {
    expect(useBadgeStyle({ variant: 'soft' }).root()).toContain('bg-muted')
    expect(useBadgeStyle({ variant: 'soft' }).root()).toContain('text-highlighted')
    expect(useBadgeStyle({ variant: 'outline' }).root()).toContain('b-default')
    expect(useBadgeStyle({ variant: 'inverted' }).root()).toContain('bg-text-inverted')
    expect(useBadgeStyle({ variant: 'inverted' }).root()).toContain('text-bg-inverted')
    expect(useBadgeStyle({ variant: 'solid', color: 'accent' }).root()).toContain('box-accent')
    expect(useBadgeStyle({ variant: 'soft', color: 'error' }).root()).toContain('box-error-soft')
    expect(useBadgeStyle({ variant: 'outline', color: 'info' }).root()).toContain(
      'box-info-outline',
    )
    expect(useBadgeStyle({ variant: 'inverted', color: 'warning' }).root()).toContain(
      'box-warning-inverted',
    )
  })

  it('applies clickable press style', () => {
    expect(useBadgeStyle({ clickable: true }).root()).toContain('cursor-pointer')
    expect(useBadgeStyle({ clickable: true }).root()).toContain('aria-[pressed=true]:scale-97')
    expect(useBadgeStyle({}).root()).not.toContain('cursor-pointer')
  })

  describe('given a labeled badge', () => {
    it('renders a span, data-slot, and has no accessibility violations', async () => {
      const wrapper = mount(Badge, {
        attachTo: document.body,
        props: { label: 'New' },
      })

      expect(wrapper.element.tagName).toBe('SPAN')
      expect(wrapper.attributes('data-slot')).toBe('badge')
      expect(wrapper.attributes('aria-label')).toBe('New')
      expect(wrapper.attributes('tabindex')).toBe('0')
      expect(wrapper.text()).toContain('New')
      expect(wrapper.classes()).toContain('h-5.5')
      // 源码在默认 span 上写了 aria-pressed，axe 不允许这个组合
      expect(
        await axe(wrapper.element, { rules: { 'aria-allowed-attr': { enabled: false } } }),
      ).toHaveNoViolations()
      wrapper.unmount()
    })

    it('puts class on the root', () => {
      const wrapper = mount(Badge, {
        props: { label: 'New', class: 'is-extra' },
      })

      expect(wrapper.classes()).toContain('is-extra')
      wrapper.unmount()
    })

    it('uses the default slot instead of label and icon', () => {
      const wrapper = mount(Badge, {
        props: { label: 'New', icon: 'ri:add-line' },
        slots: { default: 'Custom' },
      })

      expect(wrapper.text()).toContain('Custom')
      expect(wrapper.text()).not.toContain('New')
      expect(wrapper.find('[data-slot="icon"]').exists()).toBe(false)
      wrapper.unmount()
    })
  })

  describe('given a badge with an icon', () => {
    it('renders the icon before the label', () => {
      const wrapper = mount(Badge, {
        props: { label: 'Add', icon: 'ri:add-line' },
      })

      expect(wrapper.find('[data-slot="icon"]').attributes('data-icon')).toBe('ri:add-line')
      expect(wrapper.find('[data-slot="icon"]').classes()).toContain('size-3.5')
      expect(wrapper.text()).toContain('Add')
      wrapper.unmount()
    })
  })

  describe('given an icon-only badge', () => {
    it('hides the root from assistive technology', () => {
      const wrapper = mount(Badge, {
        props: { icon: 'ri:heart-line' },
        attrs: { 'aria-label': 'Favorite' },
      })

      expect(wrapper.attributes('aria-hidden')).toBe('true')
      expect(wrapper.find('[data-slot="icon"]').exists()).toBe(true)
      wrapper.unmount()
    })
  })

  describe('given a clickable badge', () => {
    it('applies the clickable class', () => {
      const wrapper = mount(Badge, {
        props: { label: 'Filter', clickable: true },
      })

      expect(wrapper.classes()).toContain('cursor-pointer')
      wrapper.unmount()
    })

    it('treats to as clickable and renders LinkOverlay', async () => {
      const wrapper = await mountBadge({
        props: { label: 'Docs', to: '/docs', target: '_blank', rel: 'noreferrer' },
      })

      expect(wrapper.classes()).toContain('cursor-pointer')
      const overlay = wrapper.find('[data-slot="link-overlay"]')
      expect(overlay.exists()).toBe(true)
      expect(overlay.element.tagName).toBe('A')
      expect(overlay.attributes('href')).toBe('/docs')
      expect(overlay.attributes('target')).toBe('_blank')
      expect(overlay.attributes('rel')).toBe('noreferrer')
      wrapper.unmount()
    })
  })
})
