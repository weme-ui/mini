import { flushPromises, mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import { nextTick } from 'vue'
import { usePopoverStyle } from './popover.style'
import Popover from './popover.vue'

function contentEl() {
  return document.body.querySelector('[role="dialog"]')
}

async function settle() {
  await nextTick()
  await flushPromises()
  await nextTick()
}

describe('popover', () => {
  it('applies default content and arrow classes', () => {
    const ui = usePopoverStyle()
    expect(ui.content()).toContain('gradient-border-vertical')
    expect(ui.content()).toContain('gradient-content-popover-bg')
    expect(ui.content()).toContain('rounded-lg')
    expect(ui.content()).toContain('shadow-xl')
    expect(ui.content()).toContain('z-popover')
    expect(ui.content()).toContain('origin-$reka-popover-content-transform-origin')
    expect(ui.arrow()).toContain('fill-popover')
    expect(ui.arrow()).toContain('stroke-border')
  })

  describe('given a click popover', () => {
    it('renders a trigger, data-slot, and has no accessibility violations', async () => {
      const wrapper = mount(Popover, {
        attachTo: document.body,
        slots: {
          default: 'Open',
          content: 'Invite sent',
        },
      })

      const trigger = wrapper.get('[data-slot="popover-trigger"]')
      expect(trigger.attributes('data-mode')).toBe('click')
      expect(trigger.attributes('aria-haspopup')).toBe('dialog')
      expect(trigger.attributes('aria-expanded')).toBe('false')
      expect(trigger.text()).toContain('Open')
      expect(await axe(wrapper.element)).toHaveNoViolations()
      wrapper.unmount()
    })

    it('opens content on trigger click', async () => {
      const wrapper = mount(Popover, {
        attachTo: document.body,
        slots: {
          default: 'Open',
          content: 'Invite sent',
        },
      })

      await wrapper.get('[data-slot="popover-trigger"]').trigger('click')
      await settle()

      const content = contentEl()
      expect(content).not.toBeNull()
      expect(content?.getAttribute('data-slot')).toBe('popover')
      expect(content?.textContent).toContain('Invite sent')
      expect(content?.className).toContain('gradient-content-popover-bg')
      expect(wrapper.get('[data-slot="popover-trigger"]').attributes('aria-expanded')).toBe('true')
      wrapper.unmount()
    })

    it('puts class on the trigger', () => {
      const wrapper = mount(Popover, {
        props: { class: 'is-extra' },
        slots: { default: 'Open', content: 'Body' },
      })

      expect(wrapper.get('[data-slot="popover-trigger"]').classes()).toContain('is-extra')
      wrapper.unmount()
    })

    it('renders the anchor slot in click mode', () => {
      const wrapper = mount(Popover, {
        attachTo: document.body,
        slots: {
          default: 'Open',
          anchor: 'Anchor',
          content: 'Body',
        },
      })

      expect(wrapper.get('[data-slot="popover-anchor"]').text()).toContain('Anchor')
      wrapper.unmount()
    })

    it('emits close:prevent when dismissible is false and Escape is pressed', async () => {
      const wrapper = mount(Popover, {
        attachTo: document.body,
        props: { dismissible: false },
        slots: {
          default: 'Open',
          content: 'Stay',
        },
      })

      await wrapper.get('[data-slot="popover-trigger"]').trigger('click')
      await settle()
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
      await settle()

      expect(wrapper.emitted('close:prevent')).toBeTruthy()
      wrapper.unmount()
    })
  })

  describe('given a hover popover', () => {
    it('sets data-mode to hover', () => {
      const wrapper = mount(Popover, {
        props: { mode: 'hover' },
        slots: { default: 'Hover', content: 'Preview' },
      })

      expect(wrapper.get('[data-slot="popover-trigger"]').attributes('data-mode')).toBe('hover')
      wrapper.unmount()
    })
  })
})
