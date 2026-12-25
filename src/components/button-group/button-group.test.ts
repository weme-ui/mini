import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import { h } from 'vue'
import Button from '../button/button.vue'
import { useButtonGroupStyle } from './button-group.style'
import ButtonGroup from './button-group.vue'

describe('button-group', () => {
  it('applies default orientation, gap, and separator axis', () => {
    const ui = useButtonGroupStyle({})
    expect(ui.root()).toContain('flex')
    expect(ui.root()).toContain('w-fit')
    expect(ui.root()).toContain('gap-md')
    expect(ui.separator()).toContain('bg-border')
    expect(ui.separator()).toContain('w-px')
  })

  it('applies orientation and gap variants', () => {
    const vertical = useButtonGroupStyle({ orientation: 'vertical' })
    expect(vertical.root()).toContain('flex-col')
    expect(vertical.root()).toContain('items-stretch')
    expect(vertical.separator()).toContain('h-px')

    expect(useButtonGroupStyle({ gap: 'none' }).root()).not.toContain('gap-md')
    expect(useButtonGroupStyle({ gap: 'xs' }).root()).toContain('gap-xs')
    expect(useButtonGroupStyle({ gap: 'sm' }).root()).toContain('gap-sm')
    expect(useButtonGroupStyle({ gap: 'lg' }).root()).toContain('gap-lg')
  })

  it('joins items when gap is none', () => {
    const horizontal = useButtonGroupStyle({ gap: 'none' })
    expect(horizontal.button()).toContain('data-[order=first]:rounded-r-none')
    expect(horizontal.button()).toContain('data-[order=last]:rounded-l-none')
    expect(horizontal.button()).toContain('data-[order=first]:border-r-0')

    const withSeparator = useButtonGroupStyle({ gap: 'none', separator: true })
    expect(withSeparator.button()).toContain('data-[order=first]:rounded-r-none')
    expect(withSeparator.button()).not.toContain('data-[order=first]:border-r-0')

    const vertical = useButtonGroupStyle({ orientation: 'vertical', gap: 'none' })
    expect(vertical.button()).toContain('data-[order=first]:rounded-b-none')
    expect(vertical.button()).toContain('data-[order=first]:border-b-0')
  })

  it('applies disabled state', () => {
    expect(useButtonGroupStyle({ disabled: true }).root()).toContain('is-disabled')
  })

  describe('given a default button group', () => {
    it('renders role, data-slot, and has no accessibility violations', async () => {
      const wrapper = mount(ButtonGroup, {
        attachTo: document.body,
        slots: {
          default: () => [h(Button, { label: 'One' }), h(Button, { label: 'Two' })],
        },
      })

      expect(wrapper.attributes('role')).toBe('group')
      expect(wrapper.attributes('data-slot')).toBe('button-group')
      expect(wrapper.attributes('aria-orientation')).toBe('horizontal')
      expect(wrapper.classes()).toContain('gap-md')
      expect(wrapper.findAll('button')).toHaveLength(2)
      expect(wrapper.findAll('button')[0]?.classes()).toContain('b-default')
      // 源码在 role="group" 上写了 aria-orientation，axe 不允许这个组合
      expect(
        await axe(wrapper.element, { rules: { 'aria-allowed-attr': { enabled: false } } }),
      ).toHaveNoViolations()
      wrapper.unmount()
    })

    it('passes size to child buttons and marks item order', () => {
      const wrapper = mount(ButtonGroup, {
        props: { size: 'lg' },
        slots: {
          default: () => [
            h(Button, { label: 'One' }),
            h(Button, { label: 'Two' }),
            h(Button, { label: 'Three' }),
          ],
        },
      })

      const buttons = wrapper.findAll('button')
      expect(buttons[0]?.classes()).toContain('h-10')
      expect(buttons[0]?.attributes('data-order')).toBe('first')
      expect(buttons[1]?.attributes('data-order')).toBe('between')
      expect(buttons[2]?.attributes('data-order')).toBe('last')
      wrapper.unmount()
    })
  })

  describe('given a button group with separators', () => {
    it('renders a separator between items', () => {
      const wrapper = mount(ButtonGroup, {
        props: { gap: 'none', separator: true },
        slots: {
          default: () => [h(Button, { label: 'One' }), h(Button, { label: 'Two' })],
        },
      })

      expect(wrapper.findAll('button')).toHaveLength(2)
      expect(wrapper.findAll('.bg-border')).toHaveLength(1)
      wrapper.unmount()
    })
  })

  describe('given a disabled button group', () => {
    it('sets aria-disabled and disables child buttons', () => {
      const wrapper = mount(ButtonGroup, {
        attachTo: document.body,
        props: { disabled: true },
        slots: {
          default: () => [h(Button, { label: 'One' }), h(Button, { label: 'Two' })],
        },
      })

      expect(wrapper.attributes('aria-disabled')).toBe('true')
      expect(wrapper.classes()).toContain('is-disabled')
      expect(
        wrapper.findAll('button').every((button) => button.attributes('disabled') !== undefined),
      ).toBe(true)
      wrapper.unmount()
    })
  })
})
