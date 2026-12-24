import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import { useLinkOverlayStyle } from './link-overlay.style'
import LinkOverlay from './link-overlay.vue'

describe('link-overlay', () => {
  it('applies the overlay base classes', () => {
    const ui = useLinkOverlayStyle()
    expect(ui).toContain('static')
    expect(ui).toContain('before:(absolute block content-empty inset-0 cursor-inherit)')
  })

  describe('given a default link overlay', () => {
    it('renders a native anchor, data-slot, and has no accessibility violations', async () => {
      const wrapper = mount(LinkOverlay, {
        attachTo: document.body,
        attrs: { href: '/docs' },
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
      expect(await axe(wrapper.element)).toHaveNoViolations()
      wrapper.unmount()
    })

    it('puts class on the root', () => {
      const wrapper = mount(LinkOverlay, {
        attrs: { href: '/docs' },
        props: { class: 'is-extra' },
        slots: { default: 'Read more' },
      })

      expect(wrapper.classes()).toContain('is-extra')
      wrapper.unmount()
    })

    it('renders as the given element', () => {
      const wrapper = mount(LinkOverlay, {
        props: { as: 'span' },
        slots: { default: 'Read more' },
      })

      expect(wrapper.element.tagName).toBe('SPAN')
      wrapper.unmount()
    })
  })

  describe('given asChild', () => {
    it('merges onto the child anchor', async () => {
      const wrapper = mount(LinkOverlay, {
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
