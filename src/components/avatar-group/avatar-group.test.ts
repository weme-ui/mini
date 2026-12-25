import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import { h } from 'vue'
import Avatar from '../avatar/avatar.vue'
import Icon from '../icon/icon.vue'
import { useAvatarGroupStyle } from './avatar-group.style'
import AvatarGroup from './avatar-group.vue'

const iconGlobal = { components: { Icon } }

describe('avatar-group', () => {
  it('applies default size overlap and ring', () => {
    const ui = useAvatarGroupStyle({})
    expect(ui.root()).toContain('flex')
    expect(ui.root()).toContain('flex-row-reverse')
    expect(ui.root()).toContain('justify-end')
    expect(ui.avatar()).toContain('ring-bg')
    expect(ui.avatar()).toContain('-me-3')
    expect(ui.avatar()).toContain('ring-1')
  })

  it('applies size variants', () => {
    expect(useAvatarGroupStyle({ size: 'xs' }).avatar()).toContain('-me-1.65')
    expect(useAvatarGroupStyle({ size: 'sm' }).avatar()).toContain('-me-2')
    expect(useAvatarGroupStyle({ size: 'lg' }).avatar()).toContain('-me-3.75')
    expect(useAvatarGroupStyle({ size: 'lg' }).avatar()).toContain('ring-1.5')
    expect(useAvatarGroupStyle({ size: 'xl' }).avatar()).toContain('-me-5.75')
    expect(useAvatarGroupStyle({ size: '2xl' }).avatar()).toContain('-me-6.75')
    expect(useAvatarGroupStyle({ size: '2xl' }).avatar()).toContain('ring-2')
    expect(useAvatarGroupStyle({ size: '4xl' }).avatar()).toContain('-me-11')
  })

  describe('given a default avatar group', () => {
    it('renders role, data-slot, and has no accessibility violations', async () => {
      const wrapper = mount(AvatarGroup, {
        attachTo: document.body,
        global: iconGlobal,
        slots: {
          default: () => [
            h(Avatar, { alt: 'A' }),
            h(Avatar, { alt: 'B' }),
            h(Avatar, { alt: 'C' }),
          ],
        },
      })

      expect(wrapper.element.tagName).toBe('DIV')
      expect(wrapper.attributes('role')).toBe('group')
      expect(wrapper.attributes('data-slot')).toBe('avatar-group')
      expect(wrapper.classes()).toContain('flex-row-reverse')
      expect(wrapper.findAll('[data-slot="avatar"]')).toHaveLength(3)
      expect(wrapper.text()).toContain('A')
      expect(wrapper.text()).toContain('B')
      expect(wrapper.text()).toContain('C')
      expect(await axe(wrapper.element)).toHaveNoViolations()
      wrapper.unmount()
    })

    it('puts class on the root', () => {
      const wrapper = mount(AvatarGroup, {
        props: { class: 'is-extra' },
        global: iconGlobal,
        slots: {
          default: () => [h(Avatar, { alt: 'A' })],
        },
      })

      expect(wrapper.classes()).toContain('is-extra')
      wrapper.unmount()
    })

    it('passes size to child avatars', () => {
      const wrapper = mount(AvatarGroup, {
        props: { size: 'lg' },
        global: iconGlobal,
        slots: {
          default: () => [h(Avatar, { alt: 'A' }), h(Avatar, { alt: 'B' })],
        },
      })

      expect(wrapper.find('[data-slot="avatar"]').classes()).toContain('size-10')
      wrapper.unmount()
    })

    it('passes color to child avatars', () => {
      const wrapper = mount(AvatarGroup, {
        props: { color: 'accent' },
        global: iconGlobal,
        slots: {
          default: () => [h(Avatar, { alt: 'A' }), h(Avatar, { alt: 'B' })],
        },
      })

      const fallbacks = wrapper.findAll('[data-slot="avatar"]')
      expect(fallbacks).toHaveLength(2)
      expect(wrapper.html()).toContain('bg-accent-3')
      wrapper.unmount()
    })

    it('lets a child avatar keep its own color', () => {
      const wrapper = mount(AvatarGroup, {
        props: { color: 'accent' },
        global: iconGlobal,
        slots: {
          default: () => [
            h(Avatar, { alt: 'A' }),
            h(Avatar, { alt: 'B', color: 'error' }),
            h(Avatar, { alt: 'C' }),
          ],
        },
      })

      const avatars = wrapper.findAll('[data-slot="avatar"]')
      expect(avatars).toHaveLength(3)
      expect(avatars[0].html()).toContain('bg-accent-3')
      expect(avatars[1].html()).toContain('bg-error-3')
      expect(avatars[1].html()).not.toContain('bg-accent-3')
      expect(avatars[2].html()).toContain('bg-accent-3')
      wrapper.unmount()
    })
  })

  describe('given an avatar group with max', () => {
    it('shows the remaining count', async () => {
      const wrapper = mount(AvatarGroup, {
        attachTo: document.body,
        props: { max: 2 },
        global: iconGlobal,
        slots: {
          default: () => [
            h(Avatar, { alt: 'A' }),
            h(Avatar, { alt: 'B' }),
            h(Avatar, { alt: 'C' }),
            h(Avatar, { alt: 'D' }),
          ],
        },
      })

      expect(wrapper.findAll('[data-slot="avatar"]')).toHaveLength(3)
      expect(wrapper.text()).toContain('+2')
      expect(wrapper.text()).toContain('A')
      expect(wrapper.text()).toContain('B')
      expect(wrapper.text()).not.toContain('C')
      expect(wrapper.text()).not.toContain('D')
      expect(await axe(wrapper.element)).toHaveNoViolations()
      wrapper.unmount()
    })

    it('passes color to the overflow avatar', () => {
      const wrapper = mount(AvatarGroup, {
        props: { max: 2, color: 'success' },
        global: iconGlobal,
        slots: {
          default: () => [
            h(Avatar, { alt: 'A' }),
            h(Avatar, { alt: 'B' }),
            h(Avatar, { alt: 'C' }),
          ],
        },
      })

      const overflow = wrapper.findAll('[data-slot="avatar"]')[0]
      expect(overflow.text()).toContain('+1')
      expect(overflow.html()).toContain('bg-success-3')
      wrapper.unmount()
    })
  })
})
