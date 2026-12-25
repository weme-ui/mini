import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import Icon from '../icon/icon.vue'
import { useAvatarStyle } from './avatar.style'
import Avatar from './avatar.vue'

const iconGlobal = { components: { Icon } }

describe('avatar', () => {
  it('applies default color and size', () => {
    const ui = useAvatarStyle({})
    expect(ui.root()).toContain('relative')
    expect(ui.root()).toContain('rounded-full')
    expect(ui.root()).toContain('size-8')
    expect(ui.fallback()).toContain('text-highlighted')
    expect(ui.fallback()).toContain('bg-muted')
    expect(ui.fallback()).toContain('text-3')
    expect(ui.image()).toContain('object-cover')
  })

  it('applies size variants', () => {
    expect(useAvatarStyle({ size: 'xs' }).root()).toContain('size-4')
    expect(useAvatarStyle({ size: 'xs' }).fallback()).toContain('text-2.5')
    expect(useAvatarStyle({ size: 'sm' }).root()).toContain('size-6')
    expect(useAvatarStyle({ size: 'lg' }).root()).toContain('size-10')
    expect(useAvatarStyle({ size: 'lg' }).fallback()).toContain('text-3.5')
    expect(useAvatarStyle({ size: 'xl' }).root()).toContain('size-16')
    expect(useAvatarStyle({ size: '2xl' }).root()).toContain('size-20')
    expect(useAvatarStyle({ size: '3xl' }).root()).toContain('size-24')
    expect(useAvatarStyle({ size: '4xl' }).root()).toContain('size-32')
    expect(useAvatarStyle({ size: '4xl' }).fallback()).toContain('text-16')
  })

  it('applies color variants on the fallback', () => {
    expect(useAvatarStyle({ color: 'accent' }).fallback()).toContain('bg-accent-3')
    expect(useAvatarStyle({ color: 'neutral' }).fallback()).toContain('text-neutral-11')
    expect(useAvatarStyle({ color: 'info' }).fallback()).toContain('bg-info-3')
    expect(useAvatarStyle({ color: 'success' }).fallback()).toContain('text-success')
    expect(useAvatarStyle({ color: 'warning' }).fallback()).toContain('bg-warning-3')
    expect(useAvatarStyle({ color: 'error' }).fallback()).toContain('text-error')
    expect(useAvatarStyle({ color: 'inverse' }).fallback()).toContain('bg-inverted')
  })

  describe('given an avatar with alt text', () => {
    it('renders a span, data-slot, fallback text, and has no accessibility violations', async () => {
      const wrapper = mount(Avatar, {
        attachTo: document.body,
        props: { alt: 'WU' },
        global: iconGlobal,
      })

      expect(wrapper.element.tagName).toBe('SPAN')
      expect(wrapper.attributes('data-slot')).toBe('avatar')
      expect(wrapper.text()).toContain('WU')
      expect(wrapper.classes()).toContain('size-8')
      expect(wrapper.find('[data-slot="icon"]').exists()).toBe(false)
      expect(await axe(wrapper.element)).toHaveNoViolations()
      wrapper.unmount()
    })

    it('puts class on the root', () => {
      const wrapper = mount(Avatar, {
        props: { alt: 'WU', class: 'is-extra' },
        global: iconGlobal,
      })

      expect(wrapper.classes()).toContain('is-extra')
      wrapper.unmount()
    })

    it('uses the fallback slot instead of alt', () => {
      const wrapper = mount(Avatar, {
        props: { alt: 'WU' },
        slots: { fallback: 'AB' },
        global: iconGlobal,
      })

      expect(wrapper.text()).toContain('AB')
      expect(wrapper.text()).not.toContain('WU')
      wrapper.unmount()
    })

    it('renders the default slot after the fallback', () => {
      const wrapper = mount(Avatar, {
        props: { alt: 'WU' },
        slots: { default: 'Extra' },
        global: iconGlobal,
      })

      expect(wrapper.text()).toContain('WU')
      expect(wrapper.text()).toContain('Extra')
      wrapper.unmount()
    })
  })

  describe('given an avatar without alt', () => {
    it('renders the default icon fallback', () => {
      const wrapper = mount(Avatar, {
        global: iconGlobal,
      })

      expect(wrapper.find('[data-slot="icon"]').attributes('data-icon')).toBe('ri:user-line')
      wrapper.unmount()
    })

    it('uses a custom icon name', () => {
      const wrapper = mount(Avatar, {
        props: { icon: 'ri:heart-line' },
        global: iconGlobal,
      })

      expect(wrapper.find('[data-slot="icon"]').attributes('data-icon')).toBe('ri:heart-line')
      wrapper.unmount()
    })
  })

  describe('given an avatar with src', () => {
    it('puts alt on the image', async () => {
      const src =
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect fill='%23666' width='64' height='64'/%3E%3C/svg%3E"
      const wrapper = mount(Avatar, {
        attachTo: document.body,
        props: { src, alt: 'WU' },
        global: iconGlobal,
      })

      const img = wrapper.find('img')
      expect(img.exists()).toBe(true)
      expect(img.attributes('alt')).toBe('WU')
      expect(img.attributes('role')).toBe('img')
      expect(await axe(wrapper.element)).toHaveNoViolations()
      wrapper.unmount()
    })
  })
})
