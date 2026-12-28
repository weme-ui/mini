import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import { useProgressBarStyle } from './progress-bar.style'
import ProgressBar from './progress-bar.vue'

describe('progress-bar', () => {
  it('applies base slot styles', () => {
    const ui = useProgressBarStyle({})
    expect(ui.root()).toContain('flex-(~ col)')
    expect(ui.root()).toContain('gap-1.5')
    expect(ui.header()).toContain('flex-(~ y-center)')
    expect(ui.track()).toContain('rounded-full')
    expect(ui.track()).toContain('bg-muted')
    expect(ui.indicator()).toContain('rounded-inherit')
    expect(ui.indicator()).toContain('h-full')
  })

  it('applies size variants', () => {
    const sm = useProgressBarStyle({ size: 'sm' })
    expect(sm.root()).toContain('text-xs')
    expect(sm.track()).toContain('h-0.75')

    const md = useProgressBarStyle({ size: 'md' })
    expect(md.root()).toContain('text-xs')
    expect(md.label()).toContain('text-sm')
    expect(md.track()).toContain('h-1.5')

    const lg = useProgressBarStyle({ size: 'lg' })
    expect(lg.root()).toContain('text-sm')
    expect(lg.label()).toContain('text-base')
    expect(lg.track()).toContain('h-2')
  })

  it('applies colors on the indicator', () => {
    expect(useProgressBarStyle({ color: 'default' }).indicator()).toContain('bg-inverted')
    expect(useProgressBarStyle({ color: 'accent' }).indicator()).toContain('bg-accent')
    expect(useProgressBarStyle({ color: 'neutral' }).indicator()).toContain('bg-neutral')
    expect(useProgressBarStyle({ color: 'info' }).indicator()).toContain('bg-info')
    expect(useProgressBarStyle({ color: 'success' }).indicator()).toContain('bg-success')
    expect(useProgressBarStyle({ color: 'warning' }).indicator()).toContain('bg-warning')
    expect(useProgressBarStyle({ color: 'error' }).indicator()).toContain('bg-error')
  })

  describe('given a labeled progress bar', () => {
    it('renders progressbar semantics, percent value, and has no accessibility violations', async () => {
      const wrapper = mount(ProgressBar, {
        attachTo: document.body,
        props: { label: 'Upload invoices', modelValue: 64 },
      })

      expect(wrapper.element.tagName).toBe('DIV')
      expect(wrapper.attributes('data-slot')).toBe('progress-bar')
      expect(wrapper.attributes('role')).toBe('progressbar')
      expect(wrapper.attributes('aria-valuemin')).toBe('0')
      expect(wrapper.attributes('aria-valuemax')).toBe('100')
      expect(wrapper.attributes('aria-valuenow')).toBe('64')
      expect(wrapper.get('h4').text()).toBe('Upload invoices')
      expect(wrapper.text()).toContain('64%')
      expect(wrapper.classes()).toContain('text-xs')
      expect(wrapper.find('.bg-inverted').exists()).toBe(true)
      expect(await axe(wrapper.element)).toHaveNoViolations()
      wrapper.unmount()
    })

    it('puts class on the root and the track', () => {
      const wrapper = mount(ProgressBar, {
        props: { label: 'Upload invoices', modelValue: 20, class: 'is-extra' },
      })

      expect(wrapper.classes()).toContain('is-extra')
      const track = wrapper.find('.rounded-full.bg-muted')
      expect(track.exists()).toBe(true)
      expect(track.classes()).toContain('is-extra')
      wrapper.unmount()
    })

    it('hides the value when hideValue is true', () => {
      const wrapper = mount(ProgressBar, {
        props: { label: 'Upload invoices', modelValue: 40, hideValue: true },
      })

      expect(wrapper.get('h4').text()).toBe('Upload invoices')
      expect(wrapper.text()).not.toContain('40%')
      wrapper.unmount()
    })

    it('hides the value when modelValue is null', () => {
      const wrapper = mount(ProgressBar, {
        props: { label: 'Connecting', modelValue: null },
      })

      expect(wrapper.attributes('data-state')).toBe('indeterminate')
      expect(wrapper.get('h4').text()).toBe('Connecting')
      expect(wrapper.text()).not.toContain('%')
      wrapper.unmount()
    })

    it('formats a raw value when format style is not percent', () => {
      const wrapper = mount(ProgressBar, {
        props: {
          label: 'Orders',
          modelValue: 128,
          max: 200,
          format: { style: 'decimal' },
        },
      })

      expect(wrapper.text()).toContain('128')
      expect(wrapper.text()).not.toContain('%')
      wrapper.unmount()
    })

    it('renders help text', () => {
      const wrapper = mount(ProgressBar, {
        props: {
          label: 'Sync stock',
          help: 'About 2 minutes left.',
          modelValue: 72,
        },
      })

      expect(wrapper.get('p').text()).toBe('About 2 minutes left.')
      wrapper.unmount()
    })

    it('renders label, value, and help slots', () => {
      const wrapper = mount(ProgressBar, {
        props: { modelValue: 50 },
        slots: {
          label: 'Slot label',
          value: 'Half',
          help: 'Slot help',
        },
      })

      expect(wrapper.text()).toContain('Slot label')
      expect(wrapper.text()).toContain('Half')
      expect(wrapper.text()).toContain('Slot help')
      wrapper.unmount()
    })
  })
})
