import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import { useIconStackStyle } from './icon-stack.style'
import IconStack from './icon-stack.vue'

describe('icon-stack', () => {
  it('applies default color and size', () => {
    const ui = useIconStackStyle({})
    expect(ui.root()).toContain('relative')
    expect(ui.root()).toContain('text-default')
    expect(ui.root()).toContain('w-18')
    expect(ui.root()).toContain('h-20')
    expect(ui.icon()).toContain('size-4')
    expect(ui.layer()).toContain('size-full')
    expect(ui.ellipse()).toContain('blur-xs')
  })

  it('applies size variants', () => {
    expect(useIconStackStyle({ size: 'xs' }).root()).toContain('w-11')
    expect(useIconStackStyle({ size: 'xs' }).root()).toContain('h-12')
    expect(useIconStackStyle({ size: 'xs' }).icon()).toContain('size-3')
    expect(useIconStackStyle({ size: 'sm' }).root()).toContain('w-14')
    expect(useIconStackStyle({ size: 'sm' }).icon()).toContain('size-3.5')
    expect(useIconStackStyle({ size: 'lg' }).root()).toContain('w-24')
    expect(useIconStackStyle({ size: 'lg' }).root()).toContain('h-28')
    expect(useIconStackStyle({ size: 'lg' }).icon()).toContain('size-6')
  })

  it('applies color variants', () => {
    expect(useIconStackStyle({ color: 'accent' }).root()).toContain('text-accent')
    expect(useIconStackStyle({ color: 'error' }).root()).toContain('text-error')
    expect(useIconStackStyle({ color: 'success' }).root()).toContain('text-success')
  })

  describe('given a default icon stack', () => {
    it('renders data-slot, hidden layers, and has no accessibility violations', async () => {
      const wrapper = mount(IconStack, {
        attachTo: document.body,
        props: { icon: 'ri:inbox-line' },
        attrs: { 'aria-label': 'Inbox' },
      })

      expect(wrapper.element.tagName).toBe('DIV')
      expect(wrapper.attributes('data-slot')).toBe('icon-stack')
      expect(wrapper.attributes('role')).toBe('img')
      expect(wrapper.attributes('aria-label')).toBe('Inbox')
      expect(wrapper.attributes('style')).toContain('--content-x: 71%')
      expect(wrapper.attributes('style')).toContain('--content-y: 58%')
      expect(wrapper.find('svg').attributes('aria-hidden')).toBe('true')
      expect(wrapper.find('[data-slot="icon"]').attributes('data-icon')).toBe('ri:inbox-line')
      expect(wrapper.find('[data-slot="icon"]').classes()).toContain('size-4')
      expect(wrapper.classes()).toContain('w-18')
      expect(await axe(wrapper.element)).toHaveNoViolations()
      wrapper.unmount()
    })

    it('writes custom content position CSS variables', () => {
      const wrapper = mount(IconStack, {
        props: { contentX: '62%', contentY: '50%' },
      })

      expect(wrapper.attributes('style')).toContain('--content-x: 62%')
      expect(wrapper.attributes('style')).toContain('--content-y: 50%')
      wrapper.unmount()
    })

    it('renders the default slot instead of the icon prop', () => {
      const wrapper = mount(IconStack, {
        props: { icon: 'ri:inbox-line' },
        slots: { default: 'Inbox' },
      })

      expect(wrapper.text()).toContain('Inbox')
      expect(wrapper.find('[data-slot="icon"]').exists()).toBe(false)
      wrapper.unmount()
    })
  })
})
