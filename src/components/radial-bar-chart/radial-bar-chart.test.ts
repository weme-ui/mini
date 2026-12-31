import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import { nextTick } from 'vue'
import ChartConfigProvider from '../chart-config-provider/chart-config-provider.vue'
import RadialBarChart from './radial-bar-chart.vue'

const data = [
  { id: 'a', label: '步行', value: 72 },
  { id: 'b', label: '运动', value: 54 },
  { id: 'c', label: '站立', value: 88 },
]

const spacing = { top: 0, bottom: 0, left: 0, right: 0 }

async function flushRender() {
  await nextTick()
  await new Promise((resolve) => setTimeout(resolve, 0))
}

function barPaths(root: Element) {
  return [...root.querySelectorAll('path')].filter((node) => {
    const cls = node.getAttribute('class') ?? ''
    return cls.includes('bar') && !cls.includes('bar-exit')
  })
}

describe('radial-bar-chart', () => {
  describe('given a radial bar chart', () => {
    it('renders the single container, bars, and has no accessibility violations', async () => {
      const wrapper = mount(RadialBarChart, {
        attachTo: document.body,
        props: {
          data,
          maxValue: 100,
          width: 240,
          height: 240,
          container: {
            margin: spacing,
            padding: spacing,
            duration: 0,
            ariaLabel: '今日活动',
          },
        } as any,
      })

      await flushRender()

      expect(wrapper.attributes('data-vis-single-container')).toBe('')
      expect(wrapper.attributes('data-slot')).toBe('radial-bar-chart')
      expect(wrapper.classes()).toContain('unovis-single-container')
      expect(wrapper.attributes('aria-label')).toBe('今日活动')
      const bars = barPaths(wrapper.element)
      expect(bars.length).toBe(data.length)
      for (const bar of bars) {
        expect(bar.getAttribute('d')).toBeTruthy()
        expect(bar.getAttribute('d')).not.toContain('NaN')
      }
      expect(await axe(wrapper.element)).toHaveNoViolations()
      wrapper.unmount()
    })

    it('keeps default gradient on bars', async () => {
      const wrapper = mount(RadialBarChart, {
        attachTo: document.body,
        props: {
          data,
          maxValue: 100,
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

      const bars = barPaths(wrapper.element)
      expect(bars.length).toBe(data.length)
      expect(getComputedStyle(bars[0]).fill.startsWith('url(')).toBe(true)
      wrapper.unmount()
    })

    it('still renders bars when only padAngle is set', async () => {
      const wrapper = mount(RadialBarChart, {
        attachTo: document.body,
        props: {
          data,
          maxValue: 100,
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

      const bars = barPaths(wrapper.element)
      expect(bars.length).toBe(data.length)
      expect(bars[0]?.getAttribute('d')).toBeTruthy()
      expect(bars[0]?.getAttribute('d')).not.toContain('NaN')
      wrapper.unmount()
    })

    it('renders background tracks by default', async () => {
      const wrapper = mount(RadialBarChart, {
        attachTo: document.body,
        props: {
          data,
          maxValue: 100,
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

      const tracks = [...wrapper.element.querySelectorAll('path')].filter((node) => {
        const cls = node.getAttribute('class') ?? ''
        return cls.includes('background')
      })
      expect(tracks.length).toBe(data.length)
      wrapper.unmount()
    })

    it('hides the bar when value is null', async () => {
      const empty = [
        { id: 'a', label: '步行', value: 72 },
        { id: 'b', label: '运动', value: null },
        { id: 'c', label: '站立', value: 88 },
      ]
      const wrapper = mount(RadialBarChart, {
        attachTo: document.body,
        props: {
          data: empty,
          maxValue: 100,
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

      const bars = barPaths(wrapper.element)
      expect(bars.length).toBe(empty.length)
      expect(bars[0]?.style.opacity).toBe('1')
      expect(bars[1]?.style.opacity).toBe('0')
      expect(bars[2]?.style.opacity).toBe('1')
      wrapper.unmount()
    })

    it('renders default slot content inside the container', async () => {
      const wrapper = mount(RadialBarChart, {
        attachTo: document.body,
        props: {
          data,
          maxValue: 100,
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
      const wrapper = mount(RadialBarChart, {
        props: {
          data,
          maxValue: 100,
          width: 240,
          height: 240,
          container: {
            margin: spacing,
            padding: spacing,
          },
        } as any,
        attrs: { 'data-slot': 'activity-radial-bar' },
      })

      expect(wrapper.attributes('data-slot')).toBe('activity-radial-bar')
      wrapper.unmount()
    })
  })

  describe('given tooltipTemplate', () => {
    it('hides tooltip by default', async () => {
      const wrapper = mount(RadialBarChart, {
        attachTo: document.body,
        props: {
          data,
          maxValue: 100,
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
      const wrapper = mount(RadialBarChart, {
        attachTo: document.body,
        props: {
          data,
          maxValue: 100,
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
      const wrapper = mount(RadialBarChart, {
        attachTo: document.body,
        props: {
          data,
          maxValue: 100,
          centralLabel: '71',
          centralSubLabel: '平均完成度',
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
      expect(labels).toContain('71')
      expect(labels.some((text) => text?.includes('平均完成度'))).toBe(true)
      wrapper.unmount()
    })
  })

  describe('given theme', () => {
    it('registers default radial bar css vars onto html through the provider', async () => {
      const wrapper = mount({
        components: { ChartConfigProvider, RadialBarChart },
        setup: () => ({ data, spacing }),
        template: `
          <ChartConfigProvider>
            <RadialBarChart
              :data="data"
              :max-value="100"
              :width="240"
              :height="240"
              :container="{ margin: spacing, padding: spacing, duration: 0 }"
            />
          </ChartConfigProvider>
        `,
      })

      await flushRender()

      const html = document.documentElement
      const root = wrapper.element.querySelector('[data-slot="radial-bar-chart"]') as HTMLElement
      expect(html.style.getPropertyValue('--vis-radial-bar-background-color')).toBe(
        'var(--bg-muted)',
      )
      expect(html.style.getPropertyValue('--vis-radial-bar-central-label-text-color')).toBe(
        'var(--text-highlighted)',
      )
      expect(root.style.getPropertyValue('--vis-radial-bar-background-color')).toBe('')
      wrapper.unmount()
    })

    it('lets theme override a default css var on the root', async () => {
      const wrapper = mount(RadialBarChart, {
        attachTo: document.body,
        props: {
          data,
          maxValue: 100,
          theme: { 'radial-bar-background-color': 'var(--info-9)' },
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
        (wrapper.element as HTMLElement).style.getPropertyValue(
          '--vis-radial-bar-background-color',
        ),
      ).toBe('var(--info-9)')
      wrapper.unmount()
    })
  })
})
