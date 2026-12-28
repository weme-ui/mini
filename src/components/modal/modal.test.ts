import { flushPromises, mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'
import { nextTick } from 'vue'
import { useModalStyle } from './modal.style'
import Modal from './modal.vue'

function contentEl() {
  return document.body.querySelector('[role="dialog"]')
}

async function settle() {
  await nextTick()
  await flushPromises()
  await nextTick()
}

describe('modal', () => {
  it('applies default slot classes', () => {
    const ui = useModalStyle({})
    expect(ui.base()).toContain('gradient-border-vertical')
    expect(ui.base()).toContain('gradient-content-(modal-bg modal-opacity)')
    expect(ui.base()).toContain('z-modal')
    expect(ui.base()).toContain('select-none')
    expect(ui.content()).toContain('bg-modal-content')
    expect(ui.content()).toContain('b-(~ modal-border)')
    expect(ui.footer()).toContain('justify-end')
    expect(ui.overlay()).toContain('bg-overlay/80')
    expect(ui.overlay()).toContain('z-overlay')
  })

  it('applies fullscreen and loading variants', () => {
    expect(useModalStyle({ fullscreen: true }).base()).toContain('inset-0')
    expect(useModalStyle({ fullscreen: false }).base()).toContain('min-w-90')
    expect(useModalStyle({ fullscreen: false }).base()).toContain('top-1/2')
    expect(useModalStyle({ loading: true }).base()).toContain('is-loading')
    expect(useModalStyle({ loading: true }).icon()).toContain('animate-spin')
  })

  describe('given a modal', () => {
    it('renders a trigger, data-slot, and has no accessibility violations', async () => {
      const wrapper = mount(Modal, {
        attachTo: document.body,
        props: {
          title: 'Invite teammate',
          description: 'They will get access to this workspace.',
        },
        slots: {
          default: 'Invite',
          content: 'Send an invite.',
        },
      })

      const trigger = wrapper.get('[data-slot="modal-trigger"]')
      expect(trigger.attributes('aria-haspopup')).toBe('dialog')
      expect(trigger.attributes('aria-expanded')).toBe('false')
      expect(trigger.text()).toContain('Invite')
      expect(await axe(wrapper.element)).toHaveNoViolations()
      wrapper.unmount()
    })

    it('opens content on trigger click', async () => {
      const wrapper = mount(Modal, {
        attachTo: document.body,
        props: {
          title: 'Invite teammate',
          description: 'They will get access to this workspace.',
        },
        slots: {
          default: 'Invite',
          content: 'Send an invite.',
        },
      })

      await wrapper.get('[data-slot="modal-trigger"]').trigger('click')
      await settle()

      const content = contentEl()
      expect(content).not.toBeNull()
      expect(content?.getAttribute('data-slot')).toBe('modal')
      expect(content?.textContent).toContain('Invite teammate')
      expect(content?.textContent).toContain('They will get access to this workspace.')
      expect(content?.textContent).toContain('Send an invite.')
      expect(content?.className).toContain('gradient-border-vertical')
      expect(content?.className).toContain('min-w-90')
      expect(wrapper.get('[data-slot="modal-trigger"]').attributes('aria-expanded')).toBe('true')
      wrapper.unmount()
    })

    it('puts class on the trigger', () => {
      const wrapper = mount(Modal, {
        props: { class: 'is-extra', title: 'Title' },
        slots: { default: 'Open', content: 'Body' },
      })

      expect(wrapper.get('[data-slot="modal-trigger"]').classes()).toContain('is-extra')
      wrapper.unmount()
    })

    it('closes when the close button is clicked', async () => {
      const wrapper = mount(Modal, {
        attachTo: document.body,
        props: {
          closable: true,
          title: 'Workspace settings',
          description: 'Rename the workspace.',
        },
        slots: { default: 'Settings', content: 'Body' },
      })

      await wrapper.get('[data-slot="modal-trigger"]').trigger('click')
      await settle()

      const close = contentEl()?.querySelector('button')
      expect(close).toBeTruthy()
      close?.dispatchEvent(new MouseEvent('click', { bubbles: true }))
      await settle()

      expect(contentEl()).toBeNull()
      wrapper.unmount()
    })

    it('shows the loading icon when loading is set', async () => {
      const wrapper = mount(Modal, {
        attachTo: document.body,
        props: {
          loading: true,
          title: 'Saving changes',
          description: 'This workspace is updating.',
        },
        slots: { default: 'Save', content: 'Body' },
      })

      await wrapper.get('[data-slot="modal-trigger"]').trigger('click')
      await settle()

      const icon = contentEl()?.querySelector('[data-slot="icon"]')
      expect(icon).not.toBeNull()
      expect(icon?.className).toContain('animate-spin')
      wrapper.unmount()
    })

    it('applies fullscreen classes when fullscreen is set', async () => {
      const wrapper = mount(Modal, {
        attachTo: document.body,
        props: {
          fullscreen: true,
          title: 'Release notes',
          description: 'What changed in this update.',
        },
        slots: { default: 'Changelog', content: 'Body' },
      })

      await wrapper.get('[data-slot="modal-trigger"]').trigger('click')
      await settle()

      expect(contentEl()?.className).toContain('inset-0')
      wrapper.unmount()
    })

    it('closes on Escape when dismissible is omitted', async () => {
      const wrapper = mount(Modal, {
        attachTo: document.body,
        props: {
          title: 'Stay here?',
          description: 'Unsaved edits will be kept.',
        },
        slots: { default: 'Open', content: 'Body' },
      })

      await wrapper.get('[data-slot="modal-trigger"]').trigger('click')
      await settle()
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
      await settle()

      expect(wrapper.emitted('close:prevent')).toBeFalsy()
      expect(contentEl()).toBeNull()
      wrapper.unmount()
    })

    it('emits close:prevent when dismissible is false and Escape is pressed', async () => {
      const wrapper = mount(Modal, {
        attachTo: document.body,
        props: {
          dismissible: false,
          title: 'Stay here?',
          description: 'Unsaved edits will be kept.',
        },
        slots: { default: 'Open', content: 'Body' },
      })

      await wrapper.get('[data-slot="modal-trigger"]').trigger('click')
      await settle()
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
      await settle()

      expect(wrapper.emitted('close:prevent')).toBeTruthy()
      wrapper.unmount()
    })

    it('keeps a hidden description when description is omitted', async () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
      const wrapper = mount(Modal, {
        attachTo: document.body,
        props: {
          title: 'Stay here?',
        },
        slots: { default: 'Open', content: 'Body' },
      })

      await wrapper.get('[data-slot="modal-trigger"]').trigger('click')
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
