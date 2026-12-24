import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import { useKbdStyle } from './kbd.style'
import Kbd from './kbd.vue'

describe('kbd', () => {
  it('applies the default soft variant and md size', () => {
    const ui = useKbdStyle({})
    expect(ui).toContain('bg-muted')
    expect(ui).toContain('text-2.75')
    expect(ui).toContain('min-w-6')
    expect(ui).toContain('h-6')
    expect(ui).toContain('rounded')
  })

  it('applies variant and size variants', () => {
    expect(useKbdStyle({ variant: 'plain' })).not.toContain('bg-muted')
    expect(useKbdStyle({ size: 'sm' })).toContain('text-2.5')
    expect(useKbdStyle({ size: 'sm' })).toContain('min-w-5')
    expect(useKbdStyle({ size: 'sm' })).toContain('h-5')
    expect(useKbdStyle({ size: 'lg' })).toContain('text-3')
    expect(useKbdStyle({ size: 'lg' })).toContain('min-w-7')
    expect(useKbdStyle({ size: 'lg' })).toContain('h-7')
  })

  describe('given a default kbd', () => {
    it('renders a native kbd and has no accessibility violations', async () => {
      const wrapper = mount(Kbd, {
        attachTo: document.body,
        props: { value: 'K' },
      })

      expect(wrapper.element.tagName).toBe('KBD')
      expect(wrapper.text()).toBe('K')
      expect(wrapper.classes()).toContain('bg-muted')
      expect(await axe(wrapper.element)).toHaveNoViolations()
      wrapper.unmount()
    })

    it('maps named keys and splits underscore shortcuts', () => {
      const enter = mount(Kbd, { props: { value: 'enter' } })
      expect(enter.text()).toBe('↵')
      enter.unmount()

      const shortcut = mount(Kbd, { props: { value: 'shift_k' } })
      expect(shortcut.text()).toBe('⇧K')
      shortcut.unmount()
    })

    it('puts class on the root', () => {
      const wrapper = mount(Kbd, {
        props: { value: 'K', class: 'is-extra' },
      })

      expect(wrapper.classes()).toContain('is-extra')
      wrapper.unmount()
    })
  })
})
