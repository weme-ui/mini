import { flushPromises, mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'
import { nextTick } from 'vue'
import { useAlertDialogStyle } from './alert-dialog.style'
import AlertDialog from './alert-dialog.vue'

function contentEl() {
  return document.body.querySelector('[role="alertdialog"]')
}

async function settle() {
  await nextTick()
  await flushPromises()
  await nextTick()
}

describe('alert-dialog', () => {
  it('applies default slot classes', () => {
    const ui = useAlertDialogStyle({})
    expect(ui.base()).toContain('gradient-border-vertical')
    expect(ui.base()).toContain('gradient-content-(alert-dialog-bg alert-dialog-opacity)')
    expect(ui.base()).toContain('z-modal')
    expect(ui.base()).toContain('select-none')
    expect(ui.content()).toContain('bg-alert-dialog-content')
    expect(ui.content()).toContain('b-b-alert-dialog-border')
    expect(ui.icon()).toContain('size-4')
    expect(ui.icon()).toContain('text-highlighted')
    expect(ui.title()).toContain('text-(base highlighted)')
    expect(ui.description()).toContain('text-(sm default)')
    expect(ui.description()).toContain('leading-normal')
    expect(ui.actions()).toContain('justify-end')
  })

  it('applies color icon colors', () => {
    expect(useAlertDialogStyle({ color: 'default' }).icon()).toContain('text-highlighted')
    expect(useAlertDialogStyle({ color: 'accent' }).icon()).toContain('text-accent')
    expect(useAlertDialogStyle({ color: 'neutral' }).icon()).toContain('text-neutral')
    expect(useAlertDialogStyle({ color: 'info' }).icon()).toContain('text-info')
    expect(useAlertDialogStyle({ color: 'success' }).icon()).toContain('text-success')
    expect(useAlertDialogStyle({ color: 'warning' }).icon()).toContain('text-warning')
    expect(useAlertDialogStyle({ color: 'error' }).icon()).toContain('text-error')
  })

  describe('given an alert dialog', () => {
    it('renders a trigger, data-slot, and has no accessibility violations', async () => {
      const wrapper = mount(AlertDialog, {
        attachTo: document.body,
        props: {
          title: 'Delete invoice?',
          description: 'INV-2048 will be removed.',
          cancelText: 'Cancel',
          actionText: 'Delete',
        },
        slots: { default: 'Delete' },
      })

      const trigger = wrapper.get('[data-slot="alert-dialog-trigger"]')
      expect(trigger.attributes('aria-haspopup')).toBe('dialog')
      expect(trigger.attributes('aria-expanded')).toBe('false')
      expect(trigger.text()).toContain('Delete')
      expect(await axe(wrapper.element)).toHaveNoViolations()
      wrapper.unmount()
    })

    it('opens content on trigger click', async () => {
      const wrapper = mount(AlertDialog, {
        attachTo: document.body,
        props: {
          title: 'Delete invoice?',
          description: 'INV-2048 will be removed.',
          cancelText: 'Cancel',
          actionText: 'Delete',
        },
        slots: { default: 'Delete' },
      })

      await wrapper.get('[data-slot="alert-dialog-trigger"]').trigger('click')
      await settle()

      const content = contentEl()
      expect(content).not.toBeNull()
      expect(content?.getAttribute('data-slot')).toBe('alert-dialog')
      expect(content?.textContent).toContain('Delete invoice?')
      expect(content?.textContent).toContain('INV-2048 will be removed.')
      expect(content?.className).toContain('gradient-border-vertical')
      expect(document.body.querySelector('.bg-overlay\\/80')).not.toBeNull()
      expect(wrapper.get('[data-slot="alert-dialog-trigger"]').attributes('aria-expanded')).toBe(
        'true',
      )
      wrapper.unmount()
    })

    it('emits confirm when the action button is clicked', async () => {
      const wrapper = mount(AlertDialog, {
        attachTo: document.body,
        props: {
          title: 'Delete invoice?',
          description: 'INV-2048 will be removed.',
          cancelText: 'Cancel',
          actionText: 'Delete',
        },
        slots: { default: 'Open' },
      })

      await wrapper.get('[data-slot="alert-dialog-trigger"]').trigger('click')
      await settle()

      const action = [...document.body.querySelectorAll('button')].find(
        (button) => button.textContent?.trim() === 'Delete',
      )
      expect(action).toBeTruthy()
      action?.click()
      await settle()

      expect(wrapper.emitted('confirm')).toBeTruthy()
      wrapper.unmount()
    })

    it('closes when the cancel button is clicked', async () => {
      const wrapper = mount(AlertDialog, {
        attachTo: document.body,
        props: {
          title: 'Delete invoice?',
          description: 'INV-2048 will be removed.',
          cancelText: 'Cancel',
          actionText: 'Delete',
        },
        slots: { default: 'Delete' },
      })

      await wrapper.get('[data-slot="alert-dialog-trigger"]').trigger('click')
      await settle()

      const cancel = [...document.body.querySelectorAll('button')].find(
        (button) => button.textContent?.trim() === 'Cancel',
      )
      expect(cancel).toBeTruthy()
      cancel?.click()
      await settle()

      expect(contentEl()).toBeNull()
      wrapper.unmount()
    })

    it('puts class on the trigger', () => {
      const wrapper = mount(AlertDialog, {
        props: { class: 'is-extra', title: 'Title' },
        slots: { default: 'Open' },
      })

      expect(wrapper.get('[data-slot="alert-dialog-trigger"]').classes()).toContain('is-extra')
      wrapper.unmount()
    })

    it('uses the status icon and error color', async () => {
      const wrapper = mount(AlertDialog, {
        attachTo: document.body,
        props: {
          status: 'error',
          title: 'Delete invoice?',
          description: 'INV-2048 will be removed.',
          cancelText: 'Cancel',
          actionText: 'Delete',
        },
        slots: { default: 'Delete' },
      })

      await wrapper.get('[data-slot="alert-dialog-trigger"]').trigger('click')
      await settle()

      const icon = contentEl()?.querySelector('[data-slot="icon"]')
      expect(icon).not.toBeNull()
      expect(icon?.className).toContain('text-error')
      wrapper.unmount()
    })

    it('emits close:prevent when dismissible is omitted and Escape is pressed', async () => {
      const wrapper = mount(AlertDialog, {
        attachTo: document.body,
        props: {
          title: 'Stay here?',
          description: 'Unsaved edits will be kept.',
          cancelText: 'Cancel',
          actionText: 'Leave',
        },
        slots: { default: 'Open' },
      })

      await wrapper.get('[data-slot="alert-dialog-trigger"]').trigger('click')
      await settle()
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
      await settle()

      expect(wrapper.emitted('close:prevent')).toBeTruthy()
      wrapper.unmount()
    })

    it('keeps a hidden description when description is omitted', async () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
      const wrapper = mount(AlertDialog, {
        attachTo: document.body,
        props: {
          title: 'Stay here?',
          cancelText: 'Cancel',
          actionText: 'Leave',
        },
        slots: { default: 'Open' },
      })

      await wrapper.get('[data-slot="alert-dialog-trigger"]').trigger('click')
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
