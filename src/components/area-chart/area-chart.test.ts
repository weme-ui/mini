import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import { nextTick } from 'vue'
import ChartConfigProvider from '../chart-config-provider/chart-config-provider.vue'
import AreaChart from './area-chart.vue'

const data = [
  { id: '1月', label: '1月', x: 1, value: 42 },
  { id: '2月', label: '2月', x: 2, value: 58 },
]

const spacing = { top: 0, bottom: 0, left: 0, right: 0 }

async function flushRender() {
  await nextTick()
  await new Promise((resolve) => setTimeout(resolve, 0))
}

describe('area-chart', () => {
  describe('given an area chart', () => {
    it('renders the xy container, area, and has no accessibility violations', async () => {
      const wrapper = mount(AreaChart, {
        attachTo: document.body,
        props: {
          data,
          xKey: 'x',
          width: 320,
          height: 180,
          container: {
            margin: spacing,
            padding: spacing,
            ariaLabel: '近两个月回款',
          },
        } as any,
      })

      await flushRender()

      expect(wrapper.attributes('data-vis-xy-container')).toBe('')
      expect(wrapper.attributes('data-slot')).toBe('area-chart')
      expect(wrapper.classes()).toContain('unovis-xy-container')
      expect(wrapper.attributes('aria-label')).toBe('近两个月回款')
      const area = wrapper.element.querySelector('path[class*=area]')
      expect(area).not.toBeNull()
      expect(area?.getAttribute('d')).toBeTruthy()
      expect(area?.getAttribute('d')).not.toContain('NaN')
      const clip = wrapper.element.querySelector('clipPath rect')
      expect(clip?.getAttribute('height')).not.toBe('NaN')
      expect(Number(clip?.getAttribute('height'))).toBeGreaterThan(0)
      expect(await axe(wrapper.element)).toHaveNoViolations()
      wrapper.unmount()
    })

    it('keeps default line when only opacity is set', async () => {
      const wrapper = mount(AreaChart, {
        attachTo: document.body,
        props: {
          data,
          xKey: 'x',
          opacity: 0.5,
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

      expect(wrapper.element.querySelector('path[class*=areaLinePath]')).not.toBeNull()
      wrapper.unmount()
    })

    it('renders one stacked area per series when value is an array', async () => {
      const multi = [
        { id: '1月', label: '1月', x: 1, value: [42, 43] },
        { id: '2月', label: '2月', x: 2, value: [58, 59] },
      ]
      const wrapper = mount(AreaChart, {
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

      const areas = [...wrapper.element.querySelectorAll('path')].filter((node) => {
        const cls = node.getAttribute('class') ?? ''
        return cls.includes('area') && !cls.includes('areaLinePath')
      })
      expect(areas.length).toBe(2)
      for (const area of areas) {
        expect(area.getAttribute('d')).toBeTruthy()
        expect(area.getAttribute('d')).not.toContain('NaN')
      }
      wrapper.unmount()
    })

    it('renders default slot content inside the container', async () => {
      const wrapper = mount(AreaChart, {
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
      const wrapper = mount(AreaChart, {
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
        attrs: { 'data-slot': 'revenue-area' },
      })

      expect(wrapper.attributes('data-slot')).toBe('revenue-area')
      wrapper.unmount()
    })
  })

  describe('given axis', () => {
    it('hides axes by default', async () => {
      const wrapper = mount(AreaChart, {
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
      const wrapper = mount(AreaChart, {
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
      const wrapper = mount(AreaChart, {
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
      const wrapper = mount(AreaChart, {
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
      const wrapper = mount(AreaChart, {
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

  describe('given scatter', () => {
    it('hides scatter points by default', async () => {
      const wrapper = mount(AreaChart, {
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
      const wrapper = mount(AreaChart, {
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
      const wrapper = mount(AreaChart, {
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
      const wrapper = mount(AreaChart, {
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
      const wrapper = mount(AreaChart, {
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
    it('registers default area css vars onto html through the provider', async () => {
      const wrapper = mount({
        components: { ChartConfigProvider, AreaChart },
        setup: () => ({ data, spacing }),
        template: `
          <ChartConfigProvider>
            <AreaChart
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
      const root = wrapper.element.querySelector('[data-slot="area-chart"]') as HTMLElement
      expect(html.style.getPropertyValue('--vis-area-fill-opacity')).toBe('1')
      expect(html.style.getPropertyValue('--vis-area-stroke-color')).toBe('none')
      expect(html.style.getPropertyValue('--vis-scatter-fill-opacity')).toBe('1')
      expect(root.style.getPropertyValue('--vis-area-fill-opacity')).toBe('')
      wrapper.unmount()
    })

    it('keeps scatter css vars on html and theme overrides on the root', async () => {
      const wrapper = mount({
        components: { ChartConfigProvider, AreaChart },
        setup: () => ({ data, spacing }),
        template: `
          <ChartConfigProvider>
            <AreaChart
              :data="data"
              x-key="x"
              :scatter="true"
              :theme="{ 'area-fill-opacity': '0.6' }"
              :width="320"
              :height="180"
              :container="{ margin: spacing, padding: spacing, duration: 0 }"
            />
          </ChartConfigProvider>
        `,
      })

      await flushRender()

      const html = document.documentElement
      const root = wrapper.element.querySelector('[data-slot="area-chart"]') as HTMLElement
      expect(root.style.getPropertyValue('--vis-area-fill-opacity')).toBe('0.6')
      expect(html.style.getPropertyValue('--vis-scatter-fill-opacity')).toBe('1')
      expect(root.style.getPropertyValue('--vis-scatter-fill-opacity')).toBe('')
      wrapper.unmount()
    })
  })
})
