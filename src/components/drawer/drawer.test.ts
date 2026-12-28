import { flushPromises, mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'
import { nextTick } from 'vue'
import { useDrawerStyle } from './drawer.style'
import Drawer from './drawer.vue'

function contentEl() {
  return document.body.querySelector('[role="dialog"]')
}

async function settle() {
  await nextTick()
  await flushPromises()
  await nextTick()
}

describe('drawer', () => {
  it('applies default slot classes', () => {
    const ui = useDrawerStyle({})
    expect(ui.base()).toContain('z-modal')
    expect(ui.base()).toContain('select-none')
    expect(ui.base()).toContain('overflow-hidden')
    expect(ui.base()).toContain('bg-drawer')
    expect(ui.container()).toContain('bg-drawer-content')
    expect(ui.container()).toContain('b-b-drawer-border')
    expect(ui.content()).toContain('p-xl')
    expect(ui.footer()).toContain('gap-sm')
    expect(ui.footer()).toContain('justify-end')
  })

  it('applies side and loading variants', () => {
    expect(useDrawerStyle({ side: 'top' }).base()).toContain('inset-x-0')
    expect(useDrawerStyle({ side: 'top' }).base()).toContain('min-h-$drawer-height')
    expect(useDrawerStyle({ side: 'right' }).base()).toContain('inset-y-0')
    expect(useDrawerStyle({ side: 'right' }).base()).toContain('min-w-$drawer-width')
    expect(useDrawerStyle({ side: 'bottom' }).base()).toContain('inset-x-0')
    expect(useDrawerStyle({ side: 'bottom' }).base()).toContain('min-h-$drawer-height')
    expect(useDrawerStyle({ side: 'left' }).base()).toContain('inset-y-0')
    expect(useDrawerStyle({ side: 'left' }).base()).toContain('min-w-$drawer-width')
    expect(useDrawerStyle({ loading: true }).base()).toContain('is-loading')
    expect(useDrawerStyle({ loading: true }).icon()).toContain('animate-spin')
  })

  describe('given a drawer', () => {
    it('renders a trigger, data-slot, and has no accessibility violations', async () => {
      const wrapper = mount(Drawer, {
        attachTo: document.body,
        props: {
          title: 'Invoice details',
          description: 'Review INV-2048.',
        },
        slots: {
          default: 'Open',
          content: 'Due 31 Mar.',
        },
      })

      const trigger = wrapper.get('[data-slot="drawer-trigger"]')
      expect(trigger.attributes('aria-haspopup')).toBe('dialog')
      expect(trigger.attributes('aria-expanded')).toBe('false')
      expect(trigger.text()).toContain('Open')
      expect(await axe(wrapper.element)).toHaveNoViolations()
      wrapper.unmount()
    })

    it('opens content on trigger click', async () => {
      const wrapper = mount(Drawer, {
        attachTo: document.body,
        props: {
          title: 'Invoice details',
          description: 'Review INV-2048.',
        },
        slots: {
          default: 'Open',
          content: 'Due 31 Mar.',
        },
      })

      await wrapper.get('[data-slot="drawer-trigger"]').trigger('click')
      await settle()

      const content = contentEl()
      expect(content).not.toBeNull()
      expect(content?.getAttribute('data-slot')).toBe('drawer')
      expect(content?.textContent).toContain('Invoice details')
      expect(content?.textContent).toContain('Review INV-2048.')
      expect(content?.textContent).toContain('Due 31 Mar.')
      expect(content?.className).toContain('inset-y-0')
      expect(content?.className).toContain('min-w-$drawer-width')
      expect(content?.getAttribute('style')).toContain('--drawer-width: 400px')
      expect(content?.getAttribute('style')).toContain('--drawer-height: 300px')
      expect(document.body.querySelector('.bg-overlay\\/80')).not.toBeNull()
      expect(wrapper.get('[data-slot="drawer-trigger"]').attributes('aria-expanded')).toBe('true')
      wrapper.unmount()
    })

    it('puts class on the trigger', () => {
      const wrapper = mount(Drawer, {
        props: { class: 'is-extra', title: 'Title' },
        slots: { default: 'Open', content: 'Body' },
      })

      expect(wrapper.get('[data-slot="drawer-trigger"]').classes()).toContain('is-extra')
      wrapper.unmount()
    })

    it('applies left side classes when side is left', async () => {
      const wrapper = mount(Drawer, {
        attachTo: document.body,
        props: {
          side: 'left',
          title: 'Filters',
          description: 'Narrow the invoice list.',
        },
        slots: { default: 'Filter', content: 'Body' },
      })

      await wrapper.get('[data-slot="drawer-trigger"]').trigger('click')
      await settle()

      expect(contentEl()?.className).toContain('rounded-l-none')
      expect(contentEl()?.className).toContain('inset-y-0')
      expect(contentEl()?.className).toContain('b-r-drawer-border')
      wrapper.unmount()
    })

    it('applies custom width and height css variables', async () => {
      const wrapper = mount(Drawer, {
        attachTo: document.body,
        props: {
          width: 520,
          height: 240,
          title: 'Invoice details',
          description: 'Review INV-2048.',
        },
        slots: { default: 'Open', content: 'Body' },
      })

      await wrapper.get('[data-slot="drawer-trigger"]').trigger('click')
      await settle()

      expect(contentEl()?.getAttribute('style')).toContain('--drawer-width: 520px')
      expect(contentEl()?.getAttribute('style')).toContain('--drawer-height: 240px')
      wrapper.unmount()
    })

    it('closes when the close button is clicked', async () => {
      const wrapper = mount(Drawer, {
        attachTo: document.body,
        props: {
          closable: true,
          title: 'Payout history',
          description: 'Recent settlement events.',
        },
        slots: { default: 'History', content: 'Body' },
      })

      await wrapper.get('[data-slot="drawer-trigger"]').trigger('click')
      await settle()

      const close = contentEl()?.querySelector('button')
      expect(close).toBeTruthy()
      close?.dispatchEvent(new MouseEvent('click', { bubbles: true }))
      await settle()

      expect(contentEl()).toBeNull()
      wrapper.unmount()
    })

    it('shows the loading icon when loading is set', async () => {
      const wrapper = mount(Drawer, {
        attachTo: document.body,
        props: {
          loading: true,
          title: 'Exporting CSV',
          description: 'March invoices are being prepared.',
        },
        slots: { default: 'Export', content: 'Body' },
      })

      await wrapper.get('[data-slot="drawer-trigger"]').trigger('click')
      await settle()

      const icon = contentEl()?.querySelector('[data-slot="icon"]')
      expect(icon).not.toBeNull()
      expect(icon?.className).toContain('animate-spin')
      wrapper.unmount()
    })

    it('closes on Escape when dismissible is omitted', async () => {
      const wrapper = mount(Drawer, {
        attachTo: document.body,
        props: {
          title: 'Stay here?',
          description: 'Unsaved filters will be kept.',
        },
        slots: { default: 'Open', content: 'Body' },
      })

      await wrapper.get('[data-slot="drawer-trigger"]').trigger('click')
      await settle()
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
      await settle()

      expect(wrapper.emitted('close:prevent')).toBeFalsy()
      expect(contentEl()).toBeNull()
      wrapper.unmount()
    })

    it('emits close:prevent when dismissible is false and Escape is pressed', async () => {
      const wrapper = mount(Drawer, {
        attachTo: document.body,
        props: {
          dismissible: false,
          title: 'Stay here?',
          description: 'Unsaved filters will be kept.',
        },
        slots: { default: 'Open', content: 'Body' },
      })

      await wrapper.get('[data-slot="drawer-trigger"]').trigger('click')
      await settle()
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
      await settle()

      expect(wrapper.emitted('close:prevent')).toBeTruthy()
      wrapper.unmount()
    })

    it('keeps a hidden description when description is omitted', async () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
      const wrapper = mount(Drawer, {
        attachTo: document.body,
        props: {
          title: 'Stay here?',
        },
        slots: { default: 'Open', content: 'Body' },
      })

      await wrapper.get('[data-slot="drawer-trigger"]').trigger('click')
      await settle()

      const content = contentEl()
      const describedBy = content?.getAttribute('aria-describedby')
      expect(content).not.toBeNull()
      expect(describedBy).toBeTruthy()
      expect(document.getElementById(describedBy!)).not.toBeNull()
      expect(warn.mock.calls.flat().join('\n')).not.toContain('Missing `Description`')
      warn.mockRestore()
      wrapper.unmount()
    })
  })
})
