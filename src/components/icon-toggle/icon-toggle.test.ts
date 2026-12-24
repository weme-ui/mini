import type { IconToggleProps } from './icon-toggle.props'
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import { iconToggleMotion } from './icon-toggle.style'
import IconToggle from './icon-toggle.vue'

function mountToggle(options: { attachTo?: HTMLElement; props: IconToggleProps }) {
  return mount(IconToggle, {
    ...options,
    global: { stubs: { transition: false } },
  })
}

describe('icon-toggle', () => {
  it('exposes scale, backward, and forward motion presets', () => {
    expect(Object.keys(iconToggleMotion)).toEqual(['scale', 'backward', 'forward'])
    expect(iconToggleMotion.scale.initial).toEqual({ scale: 0.85 })
    expect(iconToggleMotion.scale.animate).toEqual({ scale: 1 })
    expect(iconToggleMotion.scale.exit).toEqual({ scale: 0.75 })
    expect(iconToggleMotion.backward.exit).toEqual({ translateX: -8, scale: 1.2, opacity: 0 })
    expect(iconToggleMotion.forward.exit).toEqual({ translateX: 8, scale: 1.2, opacity: 0 })
  })

  describe('given a default icon toggle', () => {
    it('renders the default icon, data-slot, and has no accessibility violations', async () => {
      const wrapper = mountToggle({
        attachTo: document.body,
        props: { defaultIcon: 'ri:heart-line', activeIcon: 'ri:heart-fill' },
      })
      const icon = wrapper.get('[data-slot="icon-toggle"]')

      expect(icon.attributes('data-slot')).toBe('icon-toggle')
      expect(icon.attributes('data-icon')).toBe('ri:heart-line')
      expect(icon.attributes('data-active')).toBeUndefined()
      expect(await axe(wrapper.element)).toHaveNoViolations()
      wrapper.unmount()
    })

    it('uses activeIcon and sets data-active when active', () => {
      const wrapper = mountToggle({
        props: {
          defaultIcon: 'ri:heart-line',
          activeIcon: 'ri:heart-fill',
          active: true,
        },
      })
      const icon = wrapper.get('[data-slot="icon-toggle"]')

      expect(icon.attributes('data-icon')).toBe('ri:heart-fill')
      expect(icon.attributes('data-active')).toBe('')
      wrapper.unmount()
    })

    it('falls back to defaultIcon when active without activeIcon', () => {
      const wrapper = mountToggle({
        props: { defaultIcon: 'ri:heart-line', active: true },
      })
      const icon = wrapper.get('[data-slot="icon-toggle"]')

      expect(icon.attributes('data-icon')).toBe('ri:heart-line')
      expect(icon.attributes('data-active')).toBe('')
      wrapper.unmount()
    })

    it('puts class on the icon root', () => {
      const wrapper = mountToggle({
        props: { defaultIcon: 'ri:heart-line', class: 'is-extra' },
      })

      expect(wrapper.get('[data-slot="icon-toggle"]').classes()).toContain('is-extra')
      wrapper.unmount()
    })
  })
})
