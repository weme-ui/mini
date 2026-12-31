import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import { nextTick } from 'vue'
import ChartConfigProvider from '../chart-config-provider/chart-config-provider.vue'
import LineChart from './line-chart.vue'

const data = [
  { id: '1月', label: '1月', x: 1, value: 42 },
  { id: '2月', label: '2月', x: 2, value: 58 },
]

const spacing = { top: 0, bottom: 0, left: 0, right: 0 }

async function flushRender() {
  await nextTick()
  await new Promise((resolve) => setTimeout(resolve, 0))
}

describe('line-chart', () => {
  describe('given a line chart', () => {
    it('renders the xy container, line, and has no accessibility violations', async () => {
      const wrapper = mount(LineChart, {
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
      expect(wrapper.attributes('data-slot')).toBe('line-chart')
      expect(wrapper.classes()).toContain('unovis-xy-container')
      expect(wrapper.attributes('aria-label')).toBe('近两个月回款')
      const line = wrapper.element.querySelector('path[class*=linePath]')
      expect(line).not.toBeNull()
      expect(line?.getAttribute('d')).toBeTruthy()
      expect(line?.getAttribute('d')).not.toContain('NaN')
      const clip = wrapper.element.querySelector('clipPath rect')
      expect(clip?.getAttribute('height')).not.toBe('NaN')
      expect(Number(clip?.getAttribute('height'))).toBeGreaterThan(0)
      expect(await axe(wrapper.element)).toHaveNoViolations()
      wrapper.unmount()
    })

    it('renders one line per series when value is an array', async () => {
      const multi = [
        { id: '1月', label: '1月', x: 1, value: [42, 43] },
        { id: '2月', label: '2月', x: 2, value: [58, 59] },
      ]
      const wrapper = mount(LineChart, {
        attachTo: document.body,
        props: {
          data: multi,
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

      const lines = wrapper.element.querySelectorAll('path[class*=linePath]')
      expect(lines.length).toBe(2)
      for (const line of lines) {
        expect(line.getAttribute('d')).toBeTruthy()
        expect(line.getAttribute('d')).not.toContain('NaN')
      }
      wrapper.unmount()
    })

    it('applies lineWidth without dropping the line', async () => {
      const wrapper = mount(LineChart, {
        attachTo: document.body,
        props: {
          data,
          xKey: 'x',
          lineWidth: 3,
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

      const line = wrapper.element.querySelector('path[class*=linePath]')
      expect(line).not.toBeNull()
      expect(line?.getAttribute('d')).toBeTruthy()
      expect(line?.getAttribute('d')).not.toContain('NaN')
      wrapper.unmount()
    })

    it('renders default slot content inside the container', async () => {
      const wrapper = mount(LineChart, {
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
      const wrapper = mount(LineChart, {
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
        attrs: { 'data-slot': 'revenue-line' },
      })

      expect(wrapper.attributes('data-slot')).toBe('revenue-line')
      wrapper.unmount()
    })
  })

  describe('given axis', () => {
    it('hides axes by default', async () => {
      const wrapper = mount(LineChart, {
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
      const wrapper = mount(LineChart, {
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
      const wrapper = mount(LineChart, {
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
    it('renders grid lines by default', async () => {
      const wrapper = mount(LineChart, {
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
      expect(grid?.querySelectorAll('line').length ?? 0).toBeGreaterThan(0)
      wrapper.unmount()
    })

    it('hides grid lines when grid is false', async () => {
      const wrapper = mount(LineChart, {
        attachTo: document.body,
        props: {
          data,
          xKey: 'x',
          axis: true,
          grid: false,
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
  })

  describe('given scatter', () => {
    it('hides scatter points by default', async () => {
      const wrapper = mount(LineChart, {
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
          },
        } as any,
      })

      await flushRender()

      expect(wrapper.element.querySelector('[class*=scatter]')).toBeNull()
      wrapper.unmount()
    })

    it('renders scatter points when scatter is true', async () => {
      const wrapper = mount(LineChart, {
        attachTo: document.body,
        props: {
          data,
          xKey: 'x',
          scatter: true,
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

      expect(wrapper.element.querySelector('[class*=scatter]')).not.toBeNull()
      expect(wrapper.element.querySelectorAll('[class*=point]').length).toBeGreaterThan(0)
      wrapper.unmount()
    })

    it('renders one scatter point per series when value is an array', async () => {
      const multi = [
        { id: '1月', label: '1月', x: 1, value: [42, 43] },
        { id: '2月', label: '2月', x: 2, value: [58, 59] },
      ]
      const wrapper = mount(LineChart, {
        attachTo: document.body,
        props: {
          data: multi,
          xKey: 'x',
          scatter: true,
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

      const points = [...wrapper.element.querySelectorAll('[class*=point]')].filter((node) => {
        const cls = node.getAttribute('class') ?? ''
        return !cls.includes('point-group')
      })
      expect(points.length).toBe(4)
      wrapper.unmount()
    })
  })

  describe('given tooltipTemplate', () => {
    it('hides tooltip and crosshair by default', async () => {
      const wrapper = mount(LineChart, {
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
      const wrapper = mount(LineChart, {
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
    it('registers default line css vars onto html through the provider', async () => {
      const wrapper = mount({
        components: { ChartConfigProvider, LineChart },
        setup: () => ({ data, spacing }),
        template: `
          <ChartConfigProvider>
            <LineChart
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
      const root = wrapper.element.querySelector('[data-slot="line-chart"]') as HTMLElement
      expect(html.style.getPropertyValue('--vis-line-cursor')).toBe('default')
      expect(html.style.getPropertyValue('--vis-line-stroke-dasharray')).toBe('none')
      expect(root.style.getPropertyValue('--vis-line-cursor')).toBe('')
      wrapper.unmount()
    })

    it('lets theme override a default css var on the root', async () => {
      const wrapper = mount({
        components: { ChartConfigProvider, LineChart },
        setup: () => ({ data, spacing }),
        template: `
          <ChartConfigProvider>
            <LineChart
              :data="data"
              x-key="x"
              :scatter="true"
              :theme="{ 'line-stroke-dasharray': '4 2' }"
              :width="320"
              :height="180"
              :container="{ margin: spacing, padding: spacing, duration: 0 }"
            />
          </ChartConfigProvider>
        `,
      })

      await flushRender()

      const html = document.documentElement
      const root = wrapper.element.querySelector('[data-slot="line-chart"]') as HTMLElement
      expect(root.style.getPropertyValue('--vis-line-stroke-dasharray')).toBe('4 2')
      expect(html.style.getPropertyValue('--vis-scatter-stroke-width')).toBe('1px')
      expect(root.style.getPropertyValue('--vis-scatter-stroke-width')).toBe('')
      wrapper.unmount()
    })
  })
})
