import { VisDonut, VisLine } from '@unovis/vue'
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import { defineComponent, h, nextTick } from 'vue'
import Chart from './chart.vue'

const xyData = [
  { x: 1, y: 42 },
  { x: 2, y: 58 },
]

const singleData = [
  { key: '已入账', value: 12 },
  { key: '待结算', value: 5 },
]

const spacing = { top: 0, bottom: 0, left: 0, right: 0 }

async function flushRender() {
  await nextTick()
  await new Promise((resolve) => setTimeout(resolve, 0))
}

describe('chart', () => {
  describe('given an xy chart', () => {
    it('renders the xy container, default slot, and has no accessibility violations', async () => {
      const wrapper = mount(Chart, {
        attachTo: document.body,
        props: {
          data: xyData,
          width: 320,
          height: 180,
          margin: spacing,
          padding: spacing,
          ariaLabel: '近两个月回款',
        },
        slots: {
          default: () =>
            h(VisLine, {
              x: (d: (typeof xyData)[number]) => d.x,
              y: (d: (typeof xyData)[number]) => d.y,
            }),
        },
      })

      await flushRender()

      expect(wrapper.attributes('data-vis-xy-container')).toBe('')
      expect(wrapper.classes()).toContain('unovis-xy-container')
      expect(wrapper.attributes('aria-label')).toBe('近两个月回款')
      expect(await axe(wrapper.element)).toHaveNoViolations()
      wrapper.unmount()
    })

    it('puts class on the root', () => {
      const wrapper = mount(Chart, {
        props: {
          data: xyData,
          width: 320,
          height: 180,
          margin: spacing,
          padding: spacing,
          class: 'is-extra',
        },
        slots: {
          default: () =>
            h(VisLine, {
              x: (d: (typeof xyData)[number]) => d.x,
              y: (d: (typeof xyData)[number]) => d.y,
            }),
        },
      })

      expect(wrapper.classes()).toContain('is-extra')
      wrapper.unmount()
    })
  })

  describe('given a single chart', () => {
    it('renders the single container', () => {
      const wrapper = mount(Chart, {
        props: {
          type: 'single',
          data: singleData,
          width: 240,
          height: 180,
          margin: spacing,
          padding: spacing,
        },
        slots: {
          default: () => h(VisDonut, { value: (d: (typeof singleData)[number]) => d.value }),
        },
      })

      expect(wrapper.attributes('data-vis-single-container')).toBe('')
      expect(wrapper.classes()).toContain('unovis-single-container')
      wrapper.unmount()
    })
  })

  describe('given chart slots', () => {
    it('renders the default slot', () => {
      const Probe = defineComponent({
        setup() {
          return () => h('span', 'Line slot')
        },
      })

      const wrapper = mount(Chart, {
        props: { data: xyData, width: 320, height: 180, margin: spacing, padding: spacing },
        slots: { default: () => h(Probe) },
      })

      expect(wrapper.text()).toContain('Line slot')
      wrapper.unmount()
    })
  })
})
