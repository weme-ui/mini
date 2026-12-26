import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import { createMemoryHistory, createRouter } from 'vue-router'
import { useLinkStyle } from './link.style'
import Link from './link.vue'

function createTestRouter() {
  return createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', component: { template: '<div />' } },
      { path: '/docs', component: { template: '<div />' } },
    ],
  })
}

async function mountLink(options: Parameters<typeof mount<typeof Link>>[1] = {}) {
  const router = createTestRouter()
  await router.push('/')
  await router.isReady()
  return mount(Link, {
    ...options,
    global: {
      ...options.global,
      plugins: [router, ...(options.global?.plugins ?? [])],
    },
  })
}

describe('link', () => {
  it('applies the default variant and color', () => {
    const ui = useLinkStyle({})
    expect(ui).toContain('flex-(inline y-center)')
    expect(ui).toContain('transition-colors')
    expect(ui).toContain('text-default')
    expect(ui).toContain('hover:text-highlighted')
    expect(ui).not.toContain('hover:underline')
  })

  it('applies variant and color variants', () => {
    expect(useLinkStyle({ variant: 'underline' })).toContain('hover:underline')
    expect(useLinkStyle({ variant: 'underline' })).toContain('underline-offset-4')
    expect(useLinkStyle({ color: 'accent' })).toContain('anchor-accent')
    expect(useLinkStyle({ color: 'neutral' })).toContain('anchor-neutral')
    expect(useLinkStyle({ color: 'info' })).toContain('anchor-info')
    expect(useLinkStyle({ color: 'success' })).toContain('anchor-success')
    expect(useLinkStyle({ color: 'warning' })).toContain('anchor-warning')
    expect(useLinkStyle({ color: 'error' })).toContain('anchor-error')
    expect(useLinkStyle({ color: 'inverted' })).toContain('text-inverted')
  })

  it('skips color, layout, and transition classes when unstyled is true', () => {
    const ui = useLinkStyle({ unstyled: true })
    expect(ui).not.toContain('flex-(inline y-center)')
    expect(ui).not.toContain('transition-colors')
    expect(ui).not.toContain('text-default')
    expect(ui).not.toContain('hover:text-highlighted')
    expect(useLinkStyle({ color: 'accent', unstyled: true })).not.toContain('anchor-accent')
  })

  describe('given a default link', () => {
    it('renders a native anchor and has no accessibility violations', async () => {
      const wrapper = await mountLink({
        attachTo: document.body,
        props: { to: '/docs', label: 'Docs' },
      })

      expect(wrapper.element.tagName).toBe('A')
      expect(wrapper.attributes('href')).toBe('/docs')
      expect(wrapper.text()).toBe('Docs')
      expect(wrapper.classes()).toContain('text-default')
      expect(await axe(wrapper.element)).toHaveNoViolations()
      wrapper.unmount()
    })

    it('puts class on the root', async () => {
      const wrapper = await mountLink({
        props: { to: '/docs', label: 'Docs', class: 'is-extra' },
      })

      expect(wrapper.classes()).toContain('is-extra')
      wrapper.unmount()
    })

    it('uses the default slot instead of label', async () => {
      const wrapper = await mountLink({
        props: { to: '/docs', label: 'Docs' },
        slots: { default: 'Read' },
      })

      expect(wrapper.text()).toBe('Read')
      wrapper.unmount()
    })
  })

  describe('given an external link', () => {
    it('uses the raw URL as href', async () => {
      const wrapper = await mountLink({
        props: { to: 'https://example.com', label: 'External' },
      })

      expect(wrapper.attributes('href')).toBe('https://example.com')
      wrapper.unmount()
    })
  })

  describe('given an unstyled link', () => {
    it('does not apply the default color class', async () => {
      const wrapper = await mountLink({
        props: { to: '/docs', label: 'Docs', unstyled: true },
      })

      expect(wrapper.classes()).not.toContain('text-default')
      expect(wrapper.classes()).not.toContain('flex-(inline y-center)')
      expect(wrapper.classes()).not.toContain('transition-colors')
      expect(wrapper.text()).toBe('Docs')
      wrapper.unmount()
    })
  })
})
