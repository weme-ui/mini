import { flushPromises, mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import { nextTick } from 'vue'
import { useImageStyle } from './image.style'
import Image from './image.vue'

const src =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect fill='%23666' width='64' height='64'/%3E%3C/svg%3E"
const fallbackSrc =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect fill='%23999' width='64' height='64'/%3E%3C/svg%3E"

describe('image', () => {
  it('applies default fit', () => {
    expect(useImageStyle({})).toContain('object-contain')
  })

  it('applies fit variants', () => {
    expect(useImageStyle({ fit: 'none' })).toContain('object-none')
    expect(useImageStyle({ fit: 'cover' })).toContain('object-cover')
    expect(useImageStyle({ fit: 'fill' })).toContain('object-fill')
    expect(useImageStyle({ fit: 'scale' })).toContain('object-scale-down')
  })

  describe('given an image with src', () => {
    it('renders an img, src, default fit, and has no accessibility violations', async () => {
      const wrapper = mount(Image, {
        attachTo: document.body,
        props: { src, width: 64, height: 64 },
        attrs: { 'aria-label': 'Cover' },
      })

      await nextTick()
      await flushPromises()

      expect(wrapper.element.tagName).toBe('IMG')
      expect(wrapper.attributes('src')).toBe(src)
      expect(wrapper.attributes('width')).toBe('64')
      expect(wrapper.attributes('height')).toBe('64')
      expect(wrapper.attributes('loading')).toBe('lazy')
      expect(wrapper.attributes('aria-label')).toBe('Cover')
      expect(wrapper.classes()).toContain('object-contain')
      expect(await axe(wrapper.element)).toHaveNoViolations()
      wrapper.unmount()
    })

    it('puts class on the root', () => {
      const wrapper = mount(Image, {
        props: { src, class: 'is-extra' },
      })

      expect(wrapper.classes()).toContain('is-extra')
      wrapper.unmount()
    })

    it('applies fit on the root', () => {
      const wrapper = mount(Image, {
        props: { src, fit: 'cover' },
      })

      expect(wrapper.classes()).toContain('object-cover')
      wrapper.unmount()
    })

    it('emits loadingStatusChange', async () => {
      const wrapper = mount(Image, {
        props: { src },
      })

      await nextTick()
      await flushPromises()

      const events = wrapper.emitted('loadingStatusChange')
      expect(events).toBeTruthy()
      expect(events?.some((event) => event[0] === 'loaded' || event[0] === 'loading')).toBe(true)
      wrapper.unmount()
    })

    it('renders the default slot', () => {
      const wrapper = mount(Image, {
        props: { src, as: 'span' },
        slots: { default: 'Caption' },
      })

      expect(wrapper.text()).toContain('Caption')
      wrapper.unmount()
    })
  })

  describe('given an image with fallbackSrc', () => {
    it('uses fallbackSrc when src is empty', async () => {
      const wrapper = mount(Image, {
        props: { src: '', fallbackSrc, fallbackDelayMs: 0 },
      })

      await nextTick()
      await flushPromises()
      await new Promise((resolve) => setTimeout(resolve, 0))
      await nextTick()

      expect(wrapper.attributes('src')).toBe(fallbackSrc)
      wrapper.unmount()
    })
  })
})
