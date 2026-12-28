import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import { useProgressCircleStyle } from './progress-circle.style'
import ProgressCircle from './progress-circle.vue'

describe('progress-circle', () => {
  it('applies base slot styles', () => {
    const ui = useProgressCircleStyle({})
    expect(ui.root()).toContain('group')
    expect(ui.root()).toContain('relative')
    expect(ui.root()).toContain('flex-(inline center)')
    expect(ui.root()).toContain('gap-sm')
    expect(ui.view()).toContain('group-data-[state=indeterminate]:animate-spin')
    expect(ui.track()).toContain('stroke-bg-muted')
    expect(ui.indicator()).toContain('transition-stroke-dashoffset')
    expect(ui.value()).toContain('font-medium')
  })

  it('applies size variants', () => {
    const sm = useProgressCircleStyle({ size: 'sm' })
    expect(sm.view()).toContain('size-4')
    expect(sm.value()).toContain('text-xs')

    const md = useProgressCircleStyle({ size: 'md' })
    expect(md.view()).toContain('size-6')
    expect(md.value()).toContain('text-sm')

    const lg = useProgressCircleStyle({ size: 'lg' })
    expect(lg.view()).toContain('size-8')
    expect(lg.value()).toContain('text-sm')
  })

  it('applies colors on the indicator', () => {
    expect(useProgressCircleStyle({ color: 'default' }).indicator()).toContain('stroke-bg-inverted')
    expect(useProgressCircleStyle({ color: 'accent' }).indicator()).toContain('stroke-accent')
    expect(useProgressCircleStyle({ color: 'neutral' }).indicator()).toContain('stroke-neutral')
    expect(useProgressCircleStyle({ color: 'info' }).indicator()).toContain('stroke-info')
    expect(useProgressCircleStyle({ color: 'success' }).indicator()).toContain('stroke-success')
    expect(useProgressCircleStyle({ color: 'warning' }).indicator()).toContain('stroke-warning')
    expect(useProgressCircleStyle({ color: 'error' }).indicator()).toContain('stroke-error')
  })

  describe('given a progress circle', () => {
    it('renders progressbar semantics, percent value, and has no accessibility violations', async () => {
      const wrapper = mount(ProgressCircle, {
        attachTo: document.body,
        props: { modelValue: 64 },
      })

      expect(wrapper.element.tagName).toBe('DIV')
      expect(wrapper.attributes('data-slot')).toBe('progress-circle')
      expect(wrapper.attributes('role')).toBe('progressbar')
      expect(wrapper.attributes('aria-valuemin')).toBe('0')
      expect(wrapper.attributes('aria-valuemax')).toBe('100')
      expect(wrapper.attributes('aria-valuenow')).toBe('64')
      expect(wrapper.text()).toContain('64%')
      expect(wrapper.find('.size-6').exists()).toBe(true)
      expect(wrapper.find('.stroke-bg-inverted').exists()).toBe(true)
      expect(await axe(wrapper.element)).toHaveNoViolations()
      wrapper.unmount()
    })

    it('puts class on the root', () => {
      const wrapper = mount(ProgressCircle, {
        props: { modelValue: 20, class: 'is-extra' },
      })

      expect(wrapper.classes()).toContain('is-extra')
      wrapper.unmount()
    })

    it('hides the value when hideValue is true', () => {
      const wrapper = mount(ProgressCircle, {
        props: { modelValue: 40, hideValue: true },
      })

      expect(wrapper.text()).not.toContain('40%')
      wrapper.unmount()
    })

    it('hides the value when modelValue is null', () => {
      const wrapper = mount(ProgressCircle, {
        props: { modelValue: null },
      })

      expect(wrapper.attributes('data-state')).toBe('indeterminate')
      expect(wrapper.text()).not.toContain('%')
      wrapper.unmount()
    })

    it('formats a raw value when format style is not percent', () => {
      const wrapper = mount(ProgressCircle, {
        props: {
          modelValue: 128,
          max: 200,
          format: { style: 'decimal' },
        },
      })

      expect(wrapper.text()).toContain('128')
      expect(wrapper.text()).not.toContain('%')
      wrapper.unmount()
    })

    it('renders the value slot with modelValue and formatted value', () => {
      const wrapper = mount(ProgressCircle, {
        props: { modelValue: 50 },
        slots: {
          value: ({
            modelValue,
            value,
          }: {
            modelValue: number | null | undefined
            value: string
          }) => `${modelValue} of ${value}`,
        },
      })

      expect(wrapper.text()).toContain('50 of 50%')
      wrapper.unmount()
    })
  })
})
