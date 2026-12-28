import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import { useOverlayStyle } from './overlay.style'
import Overlay from './overlay.vue'

describe('overlay', () => {
  it('applies the overlay base classes', () => {
    const ui = useOverlayStyle()
    expect(ui).toContain('fixed')
    expect(ui).toContain('inset-0')
    expect(ui).toContain('z-overlay')
    expect(ui).toContain('bg-overlay/80')
    expect(ui).toContain('backdrop-blur-sm')
  })

  describe('given an overlay', () => {
    it('renders the base classes and has no accessibility violations', async () => {
      const wrapper = mount(Overlay, {
        attachTo: document.body,
      })

      expect(wrapper.classes()).toContain('fixed')
      expect(wrapper.classes()).toContain('inset-0')
      expect(wrapper.classes()).toContain('z-overlay')
      expect(wrapper.classes()).toContain('bg-overlay/80')
      expect(await axe(wrapper.element)).toHaveNoViolations()
      wrapper.unmount()
    })

    it('puts class on the root', () => {
      const wrapper = mount(Overlay, {
        props: { class: 'is-extra' },
      })

      expect(wrapper.classes()).toContain('is-extra')
      wrapper.unmount()
    })

    it('renders the default slot', () => {
      const wrapper = mount(Overlay, {
        slots: { default: 'INV-2048' },
      })

      expect(wrapper.text()).toContain('INV-2048')
      wrapper.unmount()
    })
  })
})
