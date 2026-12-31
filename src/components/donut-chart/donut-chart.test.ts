import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import { nextTick } from 'vue'
import ChartConfigProvider from '../chart-config-provider/chart-config-provider.vue'
import DonutChart from './donut-chart.vue'

const data = [
  { id: 'a', label: '直接', value: 42 },
  { id: 'b', label: '搜索', value: 28 },
  { id: 'c', label: '推荐', value: 18 },
]

const spacing = { top: 0, bottom: 0, left: 0, right: 0 }

async function flushRender() {
  await nextTick()
  await new Promise((resolve) => setTimeout(resolve, 0))
}

function segmentPaths(root: Element) {
  return [...root.querySelectorAll('path')].filter((node) => {
    const cls = node.getAttribute('class') ?? ''
    return cls.includes('segment') && !cls.includes('segment-exit')
  })
}

describe('donut-chart', () => {
  describe('given a donut chart', () => {
    it('renders the single container, segments, and has no accessibility violations', async () => {
      const wrapper = mount(DonutChart, {
        attachTo: document.body,
        props: {
          data,
          width: 240,
          height: 240,
          container: {
            margin: spacing,
            padding: spacing,
            duration: 0,
            ariaLabel: '流量来源',
          },
        } as any,
      })

      await flushRender()

      expect(wrapper.attributes('data-vis-single-container')).toBe('')
      expect(wrapper.attributes('data-slot')).toBe('donut-chart')
      expect(wrapper.classes()).toContain('unovis-single-container')
      expect(wrapper.attributes('aria-label')).toBe('流量来源')
      const segments = segmentPaths(wrapper.element)
      expect(segments.length).toBe(data.length)
      for (const segment of segments) {
        expect(segment.getAttribute('d')).toBeTruthy()
        expect(segment.getAttribute('d')).not.toContain('NaN')
      }
      expect(await axe(wrapper.element)).toHaveNoViolations()
      wrapper.unmount()
    })

    it('keeps default gradient on segments', async () => {
      const wrapper = mount(DonutChart, {
        attachTo: document.body,
        props: {
          data,
          width: 240,
          height: 240,
          container: {
            margin: spacing,
            padding: spacing,
            duration: 0,
          },
        } as any,
      })

      await flushRender()

      const segments = segmentPaths(wrapper.element)
      expect(segments.length).toBe(data.length)
      expect(getComputedStyle(segments[0]).fill.startsWith('url(')).toBe(true)
      wrapper.unmount()
    })

    it('still renders segments when only padAngle is set', async () => {
      const wrapper = mount(DonutChart, {
        attachTo: document.body,
        props: {
          data,
          padAngle: 0.03,
          width: 240,
          height: 240,
          container: {
            margin: spacing,
            padding: spacing,
            duration: 0,
          },
        } as any,
      })

      await flushRender()

      const segments = segmentPaths(wrapper.element)
      expect(segments.length).toBe(data.length)
      expect(segments[0]?.getAttribute('d')).toBeTruthy()
      expect(segments[0]?.getAttribute('d')).not.toContain('NaN')
      wrapper.unmount()
    })

    it('renders default slot content inside the container', async () => {
      const wrapper = mount(DonutChart, {
        attachTo: document.body,
        props: {
          data,
          width: 240,
          height: 240,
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
      const wrapper = mount(DonutChart, {
        props: {
          data,
          width: 240,
          height: 240,
          container: {
            margin: spacing,
            padding: spacing,
          },
        } as any,
        attrs: { 'data-slot': 'traffic-donut' },
      })

      expect(wrapper.attributes('data-slot')).toBe('traffic-donut')
      wrapper.unmount()
    })
  })

  describe('given tooltipTemplate', () => {
    it('hides tooltip by default', async () => {
      const wrapper = mount(DonutChart, {
        attachTo: document.body,
        props: {
          data,
          width: 240,
          height: 240,
          container: {
            margin: spacing,
            padding: spacing,
          },
        } as any,
      })

      await flushRender()

      expect(wrapper.element.querySelector('[data-vis-tooltip]')).toBeNull()
      wrapper.unmount()
    })

    it('renders tooltip when tooltipTemplate is set', async () => {
      const wrapper = mount(DonutChart, {
        attachTo: document.body,
        props: {
          data,
          tooltipTemplate: (d: (typeof data)[number]) => `${d.value}`,
          width: 240,
          height: 240,
          container: {
            margin: spacing,
            padding: spacing,
          },
        } as any,
      })

      await flushRender()

      expect(wrapper.element.querySelector('[data-vis-tooltip]')).not.toBeNull()
      wrapper.unmount()
    })
  })

  describe('given centralLabel', () => {
    it('renders the central label', async () => {
      const wrapper = mount(DonutChart, {
        attachTo: document.body,
        props: {
          data,
          centralLabel: '88',
          centralSubLabel: '合计',
          width: 240,
          height: 240,
          container: {
            margin: spacing,
            padding: spacing,
            duration: 0,
          },
        } as any,
      })

      await flushRender()

      const labels = [...wrapper.element.querySelectorAll('text')].map((node) => node.textContent)
      expect(labels).toContain('88')
      expect(labels.some((text) => text?.includes('合计'))).toBe(true)
      wrapper.unmount()
    })
  })

  describe('given theme', () => {
    it('registers default donut css vars onto html through the provider', async () => {
      const wrapper = mount({
        components: { ChartConfigProvider, DonutChart },
        setup: () => ({ data, spacing }),
        template: `
          <ChartConfigProvider>
            <DonutChart
              :data="data"
              :width="240"
              :height="240"
              :container="{ margin: spacing, padding: spacing, duration: 0 }"
            />
          </ChartConfigProvider>
        `,
      })

      await flushRender()

      const html = document.documentElement
      const root = wrapper.element.querySelector('[data-slot="donut-chart"]') as HTMLElement
      expect(html.style.getPropertyValue('--vis-donut-background-color')).toBe('var(--bg-muted)')
      expect(html.style.getPropertyValue('--vis-donut-central-label-text-color')).toBe(
        'var(--text-highlighted)',
      )
      expect(html.style.getPropertyValue('--vis-donut-central-sub-label-text-color')).toBe(
        'var(--text-subtle)',
      )
      expect(root.style.getPropertyValue('--vis-donut-background-color')).toBe('')
      wrapper.unmount()
    })

    it('lets theme override a default css var on the root', async () => {
      const wrapper = mount(DonutChart, {
        attachTo: document.body,
        props: {
          data,
          theme: { 'donut-background-color': 'var(--info-9)' },
          width: 240,
          height: 240,
          container: {
            margin: spacing,
            padding: spacing,
            duration: 0,
          },
        } as any,
      })

      await flushRender()

      expect(
        (wrapper.element as HTMLElement).style.getPropertyValue('--vis-donut-background-color'),
      ).toBe('var(--info-9)')
      wrapper.unmount()
    })

    it('lets chart theme override the provider theme', async () => {
      const wrapper = mount({
        components: { ChartConfigProvider, DonutChart },
        setup: () => ({ data, spacing }),
        template: `
          <ChartConfigProvider :theme="{ 'donut-background-color': 'var(--warning-9)' }">
            <DonutChart
              :data="data"
              :theme="{ 'donut-background-color': 'var(--info-9)' }"
              :width="240"
              :height="240"
              :container="{ margin: spacing, padding: spacing, duration: 0 }"
            />
          </ChartConfigProvider>
        `,
      })

      await flushRender()

      const html = document.documentElement
      const root = wrapper.element.querySelector('[data-slot="donut-chart"]') as HTMLElement
      expect(html.style.getPropertyValue('--vis-donut-background-color')).toBe('var(--warning-9)')
      expect(root.style.getPropertyValue('--vis-donut-background-color')).toBe('var(--info-9)')
      wrapper.unmount()
    })
  })
})
