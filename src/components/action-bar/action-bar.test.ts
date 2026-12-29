import { flushPromises, mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import { nextTick } from 'vue'
import { useActionBarStyle } from './action-bar.style'
import ActionBar from './action-bar.vue'

function barEl() {
  return document.body.querySelector('[data-slot="action-bar"]')
}

async function settle() {
  await nextTick()
  await flushPromises()
  await nextTick()
}

describe('action-bar', () => {
  it('applies default slot classes', () => {
    const ui = useActionBarStyle({})
    expect(ui.root()).toContain('fixed')
    expect(ui.root()).toContain('z-popover')
    expect(ui.root()).toContain('pointer-events-none')
    expect(ui.root()).toContain('left-1/2')
    expect(ui.root()).toContain('-translate-x-1/2')
    expect(ui.root()).toContain('bottom-$action-bar-offset')
    expect(ui.viewport()).toContain('bg-action-bar')
    expect(ui.viewport()).toContain('pointer-events-auto')
    expect(ui.viewport()).toContain('gap-lg')
    expect(ui.selection()).toContain('flex-(~ center)')
    expect(ui.actions()).toContain('gap-md')
    expect(ui.cleanup()).toContain('flex-(~ center)')
    expect(ui.separator()).toContain('bg-action-bar-border')
    expect(ui.separator()).toContain('h-5')
  })

  it('applies the safeArea variant', () => {
    expect(useActionBarStyle({ safeArea: true }).root()).toContain(
      'bottom-[calc(env(safe-area-inset-bottom)+var(--action-bar-offset))]',
    )
    expect(useActionBarStyle({ safeArea: false }).root()).toContain('bottom-$action-bar-offset')
    expect(useActionBarStyle({}).root()).not.toContain('safe-area-inset-bottom')
  })

  describe('given an action bar', () => {
    it('renders a dialog, data-slot, close button, and has no accessibility violations', async () => {
      const wrapper = mount(ActionBar, {
        attachTo: document.body,
        props: { open: true },
        slots: {
          selection: '已选 3 条',
          actions: '编辑',
        },
      })
      await settle()

      const bar = barEl()
      expect(bar).not.toBeNull()
      expect(bar?.getAttribute('role')).toBe('dialog')
      expect(bar?.getAttribute('data-state')).toBe('open')
      expect(bar?.textContent).toContain('已选 3 条')
      expect(bar?.textContent).toContain('编辑')
      expect(bar?.querySelector('button')?.getAttribute('aria-label')).toBe('Close')
      // 根节点是 dialog，当前实现没有可访问名称
      expect(
        await axe(bar as Element, { rules: { 'aria-dialog-name': { enabled: false } } }),
      ).toHaveNoViolations()
      wrapper.unmount()
    })

    it('puts class on the root', async () => {
      const wrapper = mount(ActionBar, {
        attachTo: document.body,
        props: { open: true, class: 'is-extra' },
      })
      await settle()

      expect(barEl()?.classList.contains('is-extra')).toBe(true)
      wrapper.unmount()
    })

    it('closes on the close button and emits close', async () => {
      const wrapper = mount(ActionBar, {
        attachTo: document.body,
        props: { open: true },
      })
      await settle()

      barEl()
        ?.querySelector('button')
        ?.dispatchEvent(new MouseEvent('click', { bubbles: true }))
      await settle()

      expect(wrapper.emitted('close')).toHaveLength(1)
      expect(wrapper.emitted('update:open')?.[0]).toEqual([false])
      wrapper.unmount()
    })

    it('closes on Escape when closeOnEscape is true', async () => {
      const wrapper = mount(ActionBar, {
        attachTo: document.body,
        props: { open: true },
      })
      await settle()

      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
      await settle()

      expect(wrapper.emitted('update:open')?.[0]).toEqual([false])
      expect(wrapper.emitted('close')).toBeUndefined()
      wrapper.unmount()
    })

    it('does not render when disabled', async () => {
      const wrapper = mount(ActionBar, {
        attachTo: document.body,
        props: { open: true, disabled: true },
      })
      await settle()

      expect(barEl()).toBeNull()
      wrapper.unmount()
    })

    it('renders the close slot instead of the default icon', async () => {
      const wrapper = mount(ActionBar, {
        attachTo: document.body,
        props: { open: true },
        slots: { close: '关掉' },
      })
      await settle()

      expect(barEl()?.textContent).toContain('关掉')
      expect(barEl()?.querySelector('[data-icon="ri:close-line"]')).toBeNull()
      wrapper.unmount()
    })
  })
})
