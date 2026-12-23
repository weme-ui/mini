import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import { useButtonStyle } from './button.style'
import Button from './button.vue'

describe('button', () => {
  it('applies default size and scalable press style', () => {
    const ui = useButtonStyle({})
    expect(ui.root()).toContain('h-8')
    expect(ui.root()).toContain('px-md')
    expect(ui.root()).toContain('gap-sm')
    expect(ui.root()).toContain('rounded')
    expect(ui.root()).toContain('bg-inverted')
    expect(ui.root()).toContain('transition-[colors,transform]')
    expect(ui.root()).toContain('aria-[pressed=true]:scale-97')
    expect(ui.icon()).toContain('size-4')
  })

  it('applies size variants', () => {
    expect(useButtonStyle({ size: 'xs' }).root()).toContain('h-5')
    expect(useButtonStyle({ size: 'sm' }).root()).toContain('h-6.5')
    expect(useButtonStyle({ size: 'lg' }).root()).toContain('h-10')
    expect(useButtonStyle({ size: 'xs' }).icon()).toContain('size-3')
    expect(useButtonStyle({ size: 'sm' }).icon()).toContain('size-3.5')
    expect(useButtonStyle({ size: 'lg' }).icon()).toContain('size-4.5')
    expect(useButtonStyle({ size: 'xs' }).root()).toContain('px-sm')
    expect(useButtonStyle({ size: 'lg' }).root()).toContain('px-lg')
  })

  it('applies appearance and color variants', () => {
    expect(useButtonStyle({ variant: 'outline' }).root()).toContain('b-default')
    expect(useButtonStyle({ variant: 'solid', color: 'accent' }).root()).toContain('btn-accent')
    expect(useButtonStyle({ variant: 'soft', color: 'error' }).root()).toContain('btn-error-soft')
    expect(useButtonStyle({ variant: 'ghost', color: 'success' }).root()).toContain(
      'btn-success-ghost',
    )
  })

  it('skips pressed scale when scalable is false', () => {
    expect(useButtonStyle({ scalable: false }).root()).not.toContain('aria-[pressed=true]:scale-97')
  })

  it('applies disabled, loading, and square states', () => {
    expect(useButtonStyle({ disabled: true }).root()).toContain('is-disabled')

    const loading = useButtonStyle({ loading: true })
    expect(loading.root()).toContain('is-loading')
    expect(loading.icon()).toContain('animate-spin')

    const square = useButtonStyle({ square: true })
    expect(square.root()).toContain('w-8')
    expect(square.root()).not.toContain('px-md')
    expect(useButtonStyle({ square: true, size: 'xs' }).root()).toContain('w-5')
    expect(useButtonStyle({ square: true, size: 'lg' }).root()).toContain('w-10')
  })

  describe('given a default button', () => {
    it('renders a native button and has no accessibility violations', async () => {
      const wrapper = mount(Button, {
        attachTo: document.body,
        props: { label: 'Save' },
      })

      expect(wrapper.element.tagName).toBe('BUTTON')
      expect(wrapper.attributes('aria-label')).toBe('Save')
      expect(wrapper.attributes('tabindex')).toBe('0')
      expect(await axe(wrapper.element)).toHaveNoViolations()
      wrapper.unmount()
    })

    it('renders the default slot after the label', () => {
      const wrapper = mount(Button, {
        props: { label: 'Save' },
        slots: { default: 'Extra' },
      })
      expect(wrapper.text()).toContain('Save')
      expect(wrapper.text()).toContain('Extra')
      wrapper.unmount()
    })
  })

  describe('given a square button', () => {
    it('applies the square width class', () => {
      const wrapper = mount(Button, {
        props: { icon: 'ri:add-line', square: true, 'aria-label': 'Add' },
      })
      expect(wrapper.classes()).toContain('w-8')
      wrapper.unmount()
    })
  })

  describe('given a disabled button', () => {
    it('sets the disabled attribute', () => {
      const wrapper = mount(Button, {
        attachTo: document.body,
        props: { label: 'Save', disabled: true },
      })
      expect(wrapper.attributes('disabled')).toBeDefined()
      wrapper.unmount()
    })
  })

  describe('given a loading button', () => {
    it('exposes aria-busy and prefers loadingLabel', () => {
      const wrapper = mount(Button, {
        attachTo: document.body,
        props: { label: 'Save', loading: true, loadingLabel: 'Saving…' },
      })
      expect(wrapper.attributes('aria-busy')).toBe('true')
      expect(wrapper.text()).toContain('Saving…')
      expect(wrapper.text()).not.toContain('Save')
      wrapper.unmount()
    })
  })
})
