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
    expect(useSurfaceStyle({ variant: 'soft' })).toContain('bg-surface-soft')
    expect(useSurfaceStyle({ variant: 'outline' })).toContain('gradient-border-vertical')
    expect(useSurfaceStyle({ variant: 'outline' })).toContain(
      'gradient-content-(surface-bg surface-opacity)',
    )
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
        props: { variant: 'soft' },
        slots: { default: 'Surface' },
      })

      expect(wrapper.classes()).toContain('bg-surface-soft')
      wrapper.unmount()
    })

    it('applies outline classes when variant is outline', () => {
      const wrapper = mount(Surface, {
        props: { variant: 'outline' },
        slots: { default: 'Surface' },
      })

      expect(wrapper.classes()).toContain('text-default')
      expect(wrapper.classes()).toContain('gradient-border-vertical')
      wrapper.unmount()
    })
  })
})
