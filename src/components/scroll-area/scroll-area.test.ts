import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import { useScrollAreaStyle } from './scroll-area.style'
import ScrollArea from './scroll-area.vue'

const tallContent = Array.from({ length: 12 }, (_, index) => `Item ${index + 1}`).join(' ')

describe('scroll-area', () => {
  it('applies the default slot classes', () => {
    const ui = useScrollAreaStyle({})
    expect(ui.root()).toContain('isolate')
    expect(ui.viewport()).toContain('size-full')
    expect(ui.viewport()).toContain('rounded-inherit')
    expect(ui.viewport()).toContain('outline-none')
    expect(ui.scrollbar()).toContain('flex')
    expect(ui.scrollbar()).toContain('bg-scrollbar')
    expect(ui.scrollbar()).toContain('rounded-full')
    expect(ui.thumb()).toContain('bg-scrollbar-thumb')
    expect(ui.thumb()).toContain('hover:bg-scrollbar-thumb-hover')
  })

  it('applies horizontal and vertical scrollbar variants', () => {
    expect(useScrollAreaStyle({}).scrollbar({ orientation: 'horizontal' })).toContain('h-scrollbar')
    expect(useScrollAreaStyle({}).scrollbar({ orientation: 'vertical' })).toContain('flex-col')
    expect(useScrollAreaStyle({}).scrollbar({ orientation: 'vertical' })).toContain('w-scrollbar')
  })

  describe('given a default scroll area', () => {
    it('sets data-slot, viewport classes, and has no accessibility violations', async () => {
      const wrapper = mount(ScrollArea, {
        attachTo: document.body,
        props: { class: 'h-24 w-40' },
        slots: { default: tallContent },
      })

      expect(wrapper.element.tagName).toBe('DIV')
      expect(wrapper.attributes('data-slot')).toBe('scroll-area')
      expect(wrapper.classes()).toContain('isolate')
      expect(wrapper.classes()).toContain('h-24')
      expect(wrapper.find('[data-reka-scroll-area-viewport]').classes()).toContain('size-full')
      expect(wrapper.find('[data-reka-scroll-area-viewport]').attributes('tabindex')).toBe('0')
      expect(wrapper.text()).toContain('Item 1')
      expect(await axe(wrapper.element)).toHaveNoViolations()
      wrapper.unmount()
    })

    it('puts class on the root', () => {
      const wrapper = mount(ScrollArea, {
        props: { class: 'is-extra' },
        slots: { default: 'Content' },
      })

      expect(wrapper.classes()).toContain('is-extra')
      wrapper.unmount()
    })

    it('renders as the given element', () => {
      const wrapper = mount(ScrollArea, {
        props: { as: 'section' },
        slots: { default: 'Content' },
      })

      expect(wrapper.element.tagName).toBe('SECTION')
      wrapper.unmount()
    })
  })

  describe('given an orientation', () => {
    it('keeps the matching axis available', () => {
      const vertical = mount(ScrollArea, {
        props: { orientation: 'vertical', type: 'always', class: 'h-24 w-40' },
        slots: { default: tallContent },
      })
      expect(vertical.attributes('data-slot')).toBe('scroll-area')
      vertical.unmount()

      const horizontal = mount(ScrollArea, {
        props: { orientation: 'horizontal', type: 'always', class: 'h-24 w-40' },
        slots: { default: tallContent },
      })
      expect(horizontal.attributes('data-slot')).toBe('scroll-area')
      horizontal.unmount()
    })
  })
})
