import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import { useSurfaceStyle } from './surface.style'
import Surface from './surface.vue'

describe('surface', () => {
  it('applies base text and default background', () => {
    const classes = useSurfaceStyle({})
    expect(classes).toContain('text-default')
    expect(classes).toContain('bg-surface')
  })

  it('applies variant backgrounds', () => {
    expect(useSurfaceStyle({ variant: 'elevated' })).toContain('bg-surface-elevated')
    expect(useSurfaceStyle({ variant: 'muted' })).toContain('bg-surface-muted')
    expect(useSurfaceStyle({ variant: 'inverted' })).toContain('bg-inverted')
    expect(useSurfaceStyle({ variant: 'none' })).toContain('text-default')
    expect(useSurfaceStyle({ variant: 'none' })).not.toContain('bg-surface')
    expect(useSurfaceStyle({ variant: 'none' })).not.toContain('bg-surface-elevated')
    expect(useSurfaceStyle({ variant: 'none' })).not.toContain('bg-surface-muted')
    expect(useSurfaceStyle({ variant: 'none' })).not.toContain('bg-inverted')
  })

  describe('given a default surface', () => {
    it('renders a div, default variant, and has no accessibility violations', async () => {
      const wrapper = mount(Surface, {
        attachTo: document.body,
        slots: { default: 'Surface' },
      })

      expect(wrapper.element.tagName).toBe('DIV')
      expect(wrapper.text()).toContain('Surface')
      expect(wrapper.classes()).toContain('text-default')
      expect(wrapper.classes()).toContain('bg-surface')
      expect(await axe(wrapper.element)).toHaveNoViolations()
      wrapper.unmount()
    })

    it('puts class on the root', () => {
      const wrapper = mount(Surface, {
        props: { class: 'is-extra' },
        slots: { default: 'Surface' },
      })

      expect(wrapper.classes()).toContain('is-extra')
      wrapper.unmount()
    })

    it('applies variant on the root', () => {
      const wrapper = mount(Surface, {
        props: { variant: 'elevated' },
        slots: { default: 'Surface' },
      })

      expect(wrapper.classes()).toContain('bg-surface-elevated')
      wrapper.unmount()
    })

    it('skips background when variant is none', () => {
      const wrapper = mount(Surface, {
        props: { variant: 'none' },
        slots: { default: 'Surface' },
      })

      expect(wrapper.classes()).toContain('text-default')
      expect(wrapper.classes()).not.toContain('bg-surface')
      wrapper.unmount()
    })
  })
})
