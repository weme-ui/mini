import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import { useSeparatorStyle } from './separator.style'
import Separator from './separator.vue'

describe('separator', () => {
  it('applies the default solid variant, default color, and horizontal orientation', () => {
    const ui = useSeparatorStyle({})
    expect(ui.root()).toContain('relative')
    expect(ui.root()).toContain('flex')
    expect(ui.root()).toContain('items-center')
    expect(ui.label()).toContain('text-(xs subtle)')
    expect(ui.label()).toContain('px-md')
    expect(ui.line()).toContain('b-solid')
    expect(ui.line()).toContain('h-px')
    expect(ui.line()).toContain('b-default')
    expect(ui.line()).toContain('b-t')
    expect(ui.line()).toContain('flex-1')
  })

  it('applies unlabeled line size when labelPosition is none', () => {
    const ui = useSeparatorStyle({ labelPosition: 'none' })
    expect(ui.root()).toContain('relative')
    expect(ui.root()).not.toContain('flex')
    expect(ui.line()).toContain('w-full')
    expect(ui.line()).toContain('h-px')
    expect(ui.line()).not.toContain('flex-1')
  })

  it('applies variant, color, orientation, and labelPosition axes', () => {
    expect(useSeparatorStyle({ variant: 'dashed' }).line()).toContain('b-dashed')
    expect(useSeparatorStyle({ variant: 'dotted' }).line()).toContain('b-dotted')
    expect(useSeparatorStyle({ variant: 'gradient' }).line()).toContain('bg-linear-to-r')
    expect(useSeparatorStyle({ variant: 'gradient', labelPosition: 'none' }).line()).toContain(
      'via-border',
    )
    expect(useSeparatorStyle({ color: 'elevated' }).line()).toContain('b-elevated')
    expect(useSeparatorStyle({ color: 'inverted' }).line()).toContain('b-inverted')
    expect(
      useSeparatorStyle({ color: 'elevated', variant: 'gradient', labelPosition: 'none' }).line(),
    ).toContain('via-border-elevated')
    expect(
      useSeparatorStyle({ color: 'inverted', variant: 'gradient', labelPosition: 'none' }).line(),
    ).toContain('via-border-inverted')

    const vertical = useSeparatorStyle({ orientation: 'vertical', labelPosition: 'none' })
    expect(vertical.line()).toContain('w-px')
    expect(vertical.line()).toContain('h-full')
    expect(vertical.line()).toContain('b-r')
    expect(useSeparatorStyle({ orientation: 'vertical', variant: 'gradient' }).line()).toContain(
      'bg-linear-to-b',
    )

    expect(useSeparatorStyle({ labelPosition: 'start' }).root()).toContain('flex')
    expect(useSeparatorStyle({ labelPosition: 'end' }).line()).toContain('flex-1')
  })

  describe('given a default separator', () => {
    it('renders role, data-slot, and has no accessibility violations', async () => {
      const wrapper = mount(Separator, {
        attachTo: document.body,
      })

      expect(wrapper.element.tagName).toBe('DIV')
      expect(wrapper.attributes('role')).toBe('separator')
      expect(wrapper.attributes('data-slot')).toBe('separator')
      expect(wrapper.attributes('data-orientation')).toBe('horizontal')
      expect(wrapper.classes()).toContain('b-solid')
      expect(wrapper.classes()).toContain('h-px')
      expect(wrapper.classes()).toContain('w-full')
      expect(wrapper.classes()).toContain('b-t')
      expect(await axe(wrapper.element)).toHaveNoViolations()
      wrapper.unmount()
    })

    it('puts class on the root', () => {
      const wrapper = mount(Separator, {
        props: { class: 'is-extra' },
      })

      expect(wrapper.classes()).toContain('is-extra')
      wrapper.unmount()
    })

    it('renders as the given element', () => {
      const wrapper = mount(Separator, {
        props: { as: 'span' },
      })

      expect(wrapper.element.tagName).toBe('SPAN')
      wrapper.unmount()
    })
  })

  describe('given a vertical separator', () => {
    it('sets aria-orientation and data-orientation', () => {
      const wrapper = mount(Separator, {
        props: { orientation: 'vertical' },
      })

      expect(wrapper.attributes('aria-orientation')).toBe('vertical')
      expect(wrapper.attributes('data-orientation')).toBe('vertical')
      expect(wrapper.classes()).toContain('w-px')
      expect(wrapper.classes()).toContain('h-full')
      expect(wrapper.classes()).toContain('b-r')
      wrapper.unmount()
    })
  })

  describe('given a decorative separator', () => {
    it('keeps role separator on the unlabeled root', () => {
      const wrapper = mount(Separator, {
        props: { decorative: true },
      })

      expect(wrapper.attributes('role')).toBe('separator')
      wrapper.unmount()
    })
  })

  describe('given a labeled separator', () => {
    it('sets aria-label, renders the label, and has no accessibility violations', async () => {
      const wrapper = mount(Separator, {
        attachTo: document.body,
        props: { label: 'OR' },
      })

      expect(wrapper.element.tagName).toBe('DIV')
      expect(wrapper.attributes('role')).toBe('separator')
      expect(wrapper.attributes('data-slot')).toBe('separator')
      expect(wrapper.attributes('aria-label')).toBe('OR')
      expect(wrapper.classes()).toContain('relative')
      expect(wrapper.classes()).toContain('flex')
      expect(wrapper.text()).toContain('OR')
      expect(wrapper.findAll('[role="none"]')).toHaveLength(2)
      expect(wrapper.find('[role="none"]')?.classes()).toContain('flex-1')
      expect(await axe(wrapper.element)).toHaveNoViolations()
      wrapper.unmount()
    })

    it('uses the default slot instead of label text', () => {
      const wrapper = mount(Separator, {
        props: { label: 'OR' },
        slots: { default: 'or' },
      })

      expect(wrapper.text()).toContain('or')
      expect(wrapper.text()).not.toContain('OR')
      wrapper.unmount()
    })

    it('renders one line when labelPosition is start or end', () => {
      const start = mount(Separator, {
        props: { label: 'OR', labelPosition: 'start' },
      })
      expect(start.findAll('[role="none"]')).toHaveLength(1)
      start.unmount()

      const end = mount(Separator, {
        props: { label: 'OR', labelPosition: 'end' },
      })
      expect(end.findAll('[role="none"]')).toHaveLength(1)
      end.unmount()
    })
  })
})
