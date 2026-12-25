import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import { createMemoryHistory, createRouter } from 'vue-router'
import { useLinkOverlayStyle } from './link-overlay.style'
import LinkOverlay from './link-overlay.vue'

function createTestRouter() {
  return createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', component: { template: '<div />' } },
      { path: '/docs', component: { template: '<div />' } },
    ],
  })
}

async function mountOverlay(options: Parameters<typeof mount<typeof LinkOverlay>>[1] = {}) {
  const router = createTestRouter()
  await router.push('/')
  await router.isReady()
  return mount(LinkOverlay, {
    ...options,
    global: {
      ...options.global,
      plugins: [router, ...(options.global?.plugins ?? [])],
    },
  })
}

describe('link-overlay', () => {
  it('applies the overlay base classes', () => {
    const ui = useLinkOverlayStyle()
    expect(ui).toContain('static')
    expect(ui).toContain('before:(absolute block content-empty inset-0 cursor-inherit)')
  })

  describe('given a default link overlay', () => {
    it('renders Link as a native anchor, data-slot, and has no accessibility violations', async () => {
      const wrapper = await mountOverlay({
        attachTo: document.body,
        props: { to: '/docs' },
        slots: { default: 'Read more' },
      })

      expect(wrapper.element.tagName).toBe('A')
      expect(wrapper.attributes('href')).toBe('/docs')
      expect(wrapper.attributes('data-slot')).toBe('link-overlay')
      expect(wrapper.text()).toBe('Read more')
      expect(wrapper.classes()).toContain('static')
      expect(wrapper.attributes('class')).toContain(
        'before:(absolute block content-empty inset-0 cursor-inherit)',
      )
      expect(wrapper.classes()).not.toContain('text-default')
      expect(await axe(wrapper.element)).toHaveNoViolations()
      wrapper.unmount()
    })

    it('puts class on the root', async () => {
      const wrapper = await mountOverlay({
        props: { to: '/docs', class: 'is-extra' },
        slots: { default: 'Read more' },
      })

      expect(wrapper.classes()).toContain('is-extra')
      wrapper.unmount()
    })

    it('renders as the given element', async () => {
      const wrapper = await mountOverlay({
        props: { as: 'span' },
        slots: { default: 'Read more' },
      })

      expect(wrapper.element.tagName).toBe('SPAN')
      wrapper.unmount()
    })
  })

  describe('given asChild', () => {
    it('merges onto the child anchor', async () => {
      const wrapper = await mountOverlay({
        attachTo: document.body,
        props: { asChild: true },
        slots: {
          default: '<a href="/docs">Read more</a>',
        },
      })

      expect(wrapper.element.tagName).toBe('A')
      expect(wrapper.attributes('href')).toBe('/docs')
      expect(wrapper.attributes('data-slot')).toBe('link-overlay')
      expect(wrapper.classes()).toContain('static')
      expect(wrapper.text()).toBe('Read more')
      expect(await axe(wrapper.element)).toHaveNoViolations()
      wrapper.unmount()
    })
  })
})
