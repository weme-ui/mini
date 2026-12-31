import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import { nextTick } from 'vue'
import ChartConfigProvider from '../chart-config-provider/chart-config-provider.vue'
import BarChart from './bar-chart.vue'

const data = [
  { id: '1月', label: '1月', x: 1, value: 42 },
  { id: '2月', label: '2月', x: 2, value: 58 },
]

const spacing = { top: 0, bottom: 0, left: 0, right: 0 }

async function flushRender() {
  await nextTick()
  await new Promise((resolve) => setTimeout(resolve, 0))
}

describe('bar-chart', () => {
  describe('given a bar chart', () => {
    it('renders the xy container, bars, and has no accessibility violations', async () => {
      const wrapper = mount(BarChart, {
        attachTo: document.body,
        props: {
          data,
          xKey: 'x',
          width: 320,
          height: 180,
          container: {
            margin: spacing,
            padding: spacing,
            duration: 0,
            ariaLabel: '近两个月回款',
          },
        } as any,
      })

      await flushRender()

      expect(wrapper.attributes('data-vis-xy-container')).toBe('')
      expect(wrapper.attributes('data-slot')).toBe('bar-chart')
      expect(wrapper.classes()).toContain('unovis-xy-container')
      expect(wrapper.attributes('aria-label')).toBe('近两个月回款')
      const bars = wrapper.element.querySelectorAll('path[class*=bar]')
      expect(bars.length).toBe(2)
      expect(bars[0]?.getAttribute('d')).toBeTruthy()
      expect(bars[0]?.getAttribute('d')).not.toContain('NaN')
      const clip = wrapper.element.querySelector('clipPath rect')
      expect(clip?.getAttribute('height')).not.toBe('NaN')
      expect(Number(clip?.getAttribute('height'))).toBeGreaterThan(0)
      expect(await axe(wrapper.element)).toHaveNoViolations()
      wrapper.unmount()
    })

    it('keeps default gradient when only color is set', async () => {
      const wrapper = mount(BarChart, {
        attachTo: document.body,
        props: {
          data,
          xKey: 'x',
          color: '#e11d48',
          width: 320,
          height: 180,
          container: {
            margin: spacing,
            padding: spacing,
            duration: 0,
          },
        } as any,
      })

      await flushRender()

      const bar = wrapper.element.querySelector('path[class*=bar]')
      expect(bar).not.toBeNull()
      expect(getComputedStyle(bar).fill.startsWith('url(')).toBe(true)
      wrapper.unmount()
    })

    it('renders one bar per series when value is an array', async () => {
      const grouped = [
        { id: '1月', label: '1月', x: 1, value: [42, 43] },
        { id: '2月', label: '2月', x: 2, value: [58, 59] },
      ]
      const wrapper = mount(BarChart, {
        attachTo: document.body,
        props: {
          data: grouped,
          xKey: 'x',
          width: 320,
          height: 180,
          container: {
            margin: spacing,
            padding: spacing,
            duration: 0,
          },
        } as any,
      })

      await flushRender()

      const groups = wrapper.element.querySelectorAll('[class*=barGroup]')
      const bars = wrapper.element.querySelectorAll('path[class*=bar]')
      expect(groups.length).toBe(2)
      expect(bars.length).toBe(4)
      for (const bar of bars) {
        expect(bar.getAttribute('d')).toBeTruthy()
        expect(bar.getAttribute('d')).not.toContain('NaN')
      }
      wrapper.unmount()
    })

    it('renders default slot content inside the container', async () => {
      const wrapper = mount(BarChart, {
        attachTo: document.body,
        props: {
          data,
          xKey: 'x',
          width: 320,
          height: 180,
          container: {
            margin: spacing,
            padding: spacing,
          },
        } as any,
        slots: { default: '<span>extra</span>' },
      })

      await flushRender()

      expect(wrapper.text()).toContain('extra')
      wrapper.unmount()
    })

    it('lets data-slot override the default', () => {
      const wrapper = mount(BarChart, {
        props: {
          data,
          xKey: 'x',
          width: 320,
          height: 180,
          container: {
            margin: spacing,
            padding: spacing,
          },
        } as any,
        attrs: { 'data-slot': 'revenue-bar' },
      })

      expect(wrapper.attributes('data-slot')).toBe('revenue-bar')
      wrapper.unmount()
    })
  })

  describe('given axis', () => {
    it('hides axes by default', async () => {
      const wrapper = mount(BarChart, {
        attachTo: document.body,
        props: {
          data,
          xKey: 'x',
          width: 320,
          height: 180,
          container: {
            margin: spacing,
            padding: spacing,
          },
        } as any,
      })

      await flushRender()

      expect(wrapper.element.querySelector('[class*=axis]')).toBeNull()
      wrapper.unmount()
    })

    it('renders axes when axis is true', async () => {
      const wrapper = mount(BarChart, {
        attachTo: document.body,
        props: {
          data,
          xKey: 'x',
          axis: true,
          width: 320,
          height: 180,
          container: {
            margin: spacing,
            padding: spacing,
          },
        } as any,
      })

      await flushRender()

      expect(wrapper.element.querySelectorAll('[class*=axis]').length).toBeGreaterThan(0)
      wrapper.unmount()
    })

    it('formats x ticks with label', async () => {
      const wrapper = mount(BarChart, {
        attachTo: document.body,
        props: {
          data,
          xKey: 'x',
          axis: 'x',
          width: 320,
          height: 180,
          container: {
            margin: spacing,
            padding: spacing,
          },
        } as any,
      })

      await flushRender()

      const labels = [...wrapper.element.querySelectorAll('text')].map((node) => node.textContent)
      expect(labels).toContain('1月')
      expect(labels).toContain('2月')
      wrapper.unmount()
    })
  })

  describe('given grid', () => {
    it('hides grid lines by default', async () => {
      const wrapper = mount(BarChart, {
        attachTo: document.body,
        props: {
          data,
          xKey: 'x',
          axis: true,
          width: 320,
          height: 180,
          container: {
            margin: spacing,
            padding: spacing,
          },
        } as any,
      })

      await flushRender()

      const grid = wrapper.element.querySelector('[class*=grid]')
      expect(grid?.querySelectorAll('line').length ?? 0).toBe(0)
      wrapper.unmount()
    })

    it('renders grid lines when grid is true', async () => {
      const wrapper = mount(BarChart, {
        attachTo: document.body,
        props: {
          data,
          xKey: 'x',
          axis: true,
          grid: true,
          width: 320,
          height: 180,
          container: {
            margin: spacing,
            padding: spacing,
          },
        } as any,
      })

      await flushRender()

      const grid = wrapper.element.querySelector('[class*=grid]')
      expect(grid?.querySelectorAll('line').length ?? 0).toBeGreaterThan(0)
      wrapper.unmount()
    })
  })

  describe('given tooltipTemplate', () => {
    it('hides tooltip and crosshair by default', async () => {
      const wrapper = mount(BarChart, {
        attachTo: document.body,
        props: {
          data,
          xKey: 'x',
          width: 320,
          height: 180,
          container: {
            margin: spacing,
            padding: spacing,
          },
        } as any,
      })

      await flushRender()

      expect(wrapper.element.querySelector('[data-vis-tooltip]')).toBeNull()
      expect(wrapper.element.querySelector('[class*=crosshair]')).toBeNull()
      wrapper.unmount()
    })

    it('renders tooltip and crosshair when tooltipTemplate is set', async () => {
      const wrapper = mount(BarChart, {
        attachTo: document.body,
        props: {
          data,
          xKey: 'x',
          tooltipTemplate: (d: (typeof data)[number]) => `${d.value}`,
          width: 320,
          height: 180,
          container: {
            margin: spacing,
            padding: spacing,
          },
        } as any,
      })

      await flushRender()

      expect(wrapper.element.querySelector('[data-vis-tooltip]')).not.toBeNull()
      expect(wrapper.element.querySelector('[class*=crosshair]')).not.toBeNull()
      wrapper.unmount()
    })
  })

  describe('given theme', () => {
    it('registers default bar css vars onto html through the provider', async () => {
      const wrapper = mount({
        components: { ChartConfigProvider, BarChart },
        setup: () => ({ data, spacing }),
        template: `
          <ChartConfigProvider>
            <BarChart
              :data="data"
              x-key="x"
              :width="320"
              :height="180"
              :container="{ margin: spacing, padding: spacing, duration: 0 }"
            />
          </ChartConfigProvider>
        `,
      })

      await flushRender()

      const html = document.documentElement
      const root = wrapper.element.querySelector('[data-slot="bar-chart"]') as HTMLElement
      expect(html.style.getPropertyValue('--vis-grouped-bar-fill-color')).toBe(
        'var(--vis-color-main)',
      )
      expect(html.style.getPropertyValue('--vis-grouped-bar-stroke-width')).toBe('0px')
      expect(root.style.getPropertyValue('--vis-grouped-bar-fill-color')).toBe('')
      wrapper.unmount()
    })

    it('lets theme override a default css var on the root', async () => {
      const wrapper = mount(BarChart, {
        attachTo: document.body,
        props: {
          data,
          xKey: 'x',
          theme: { 'grouped-bar-stroke-width': '1px' },
          width: 320,
          height: 180,
          container: {
            margin: spacing,
            padding: spacing,
            duration: 0,
          },
        } as any,
      })

      await flushRender()

      expect(
        (wrapper.element as HTMLElement).style.getPropertyValue('--vis-grouped-bar-stroke-width'),
      ).toBe('1px')
      wrapper.unmount()
    })
  })
})
