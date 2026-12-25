import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import { useSkeletonStyle } from './skeleton.style'
import Skeleton from './skeleton.vue'

describe('skeleton', () => {
  it('applies base pulse styles', () => {
    const classes = useSkeletonStyle({})
    expect(classes).toContain('relative')
    expect(classes).toContain('bg-elevated')
    expect(classes).toContain('animate-pulse')
    expect(classes).toContain('will-change-transform')
  })

  it('applies variant styles', () => {
    expect(useSkeletonStyle({ variant: 'text' })).toContain('rounded-full')
    expect(useSkeletonStyle({ variant: 'text' })).toContain('h-3')
    expect(useSkeletonStyle({ variant: 'rect' })).toContain('rounded')
    expect(useSkeletonStyle({ variant: 'circle' })).toContain('rounded-full')
  })

  describe('given a default skeleton', () => {
    it('renders a div, default rect variant, and has no accessibility violations', async () => {
      const wrapper = mount(Skeleton, {
        attachTo: document.body,
        props: { class: 'h-8 w-24' },
      })

      expect(wrapper.element.tagName).toBe('DIV')
      expect(wrapper.classes()).toContain('bg-elevated')
      expect(wrapper.classes()).toContain('animate-pulse')
      expect(wrapper.classes()).toContain('rounded')
      expect(wrapper.classes()).toContain('h-8')
      expect(wrapper.classes()).toContain('w-24')
      expect(await axe(wrapper.element)).toHaveNoViolations()
      wrapper.unmount()
    })

    it('puts class on the root', () => {
      const wrapper = mount(Skeleton, {
        props: { class: 'is-extra' },
      })

      expect(wrapper.classes()).toContain('is-extra')
      wrapper.unmount()
    })

    it('applies variant on the root', () => {
      const wrapper = mount(Skeleton, {
        props: { variant: 'circle' },
      })

      expect(wrapper.classes()).toContain('rounded-full')
      wrapper.unmount()
    })
  })
})
