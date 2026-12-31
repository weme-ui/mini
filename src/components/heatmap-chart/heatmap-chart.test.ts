import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import { nextTick } from 'vue'
import ChartConfigProvider from '../chart-config-provider/chart-config-provider.vue'
import HeatmapChart from './heatmap-chart.vue'

const data = [
  { id: '1', label: '一', value: 2 },
  { id: '2', label: '二', value: 5 },
  { id: '3', label: '三', value: 8 },
  { id: '4', label: '四', value: 3 },
  { id: '5', label: '五', value: 9 },
  { id: '6', label: '六', value: 1 },
  { id: '7', label: '日', value: 4 },
  { id: '8', label: '一', value: 6 },
]

const spacing = { top: 0, bottom: 0, left: 0, right: 0 }

async function flushRender() {
  await nextTick()
  await new Promise((resolve) => setTimeout(resolve, 0))
}

function cellPaths(root: Element) {
  return [...root.querySelectorAll('path')].filter((node) => {
    const cls = node.getAttribute('class') ?? ''
    return cls.includes('cell')
  })
}

describe('heatmap-chart', () => {
  describe('given a heatmap chart', () => {
    it('renders the single container, cells, and has no accessibility violations', async () => {
      const wrapper = mount(HeatmapChart, {
        attachTo: document.body,
        props: {
          data,
          width: 320,
          height: 180,
          container: {
            margin: spacing,
            padding: spacing,
            duration: 0,
            ariaLabel: '近两周活跃',
          },
        } as any,
      })

      await flushRender()

      expect(wrapper.attributes('data-vis-single-container')).toBe('')
      expect(wrapper.attributes('data-slot')).toBe('heatmap-chart')
      expect(wrapper.classes()).toContain('unovis-single-container')
      expect(wrapper.attributes('aria-label')).toBe('近两周活跃')
      const cells = cellPaths(wrapper.element)
      expect(cells.length).toBe(data.length)
      for (const cell of cells) {
        expect(cell.getAttribute('d')).toBeTruthy()
        expect(cell.getAttribute('d')).not.toContain('NaN')
      }
      expect(await axe(wrapper.element)).toHaveNoViolations()
      wrapper.unmount()
    })

    it('uses square cells and fits columns to the container width', async () => {
      const wrapper = mount(HeatmapChart, {
        attachTo: document.body,
        props: {
          data,
          width: 320,
          container: {
            margin: spacing,
            padding: spacing,
            duration: 0,
          },
        } as any,
      })

      await flushRender()

      const cells = cellPaths(wrapper.element)
      expect(cells.length).toBe(data.length)
      expect(cells[0]?.getAttribute('d')).toContain('h10')
      expect(cells[0]?.getAttribute('d')).toContain('v10')
      const svg = wrapper.element.querySelector('svg')
      expect(svg?.getAttribute('width')).toBe('320')
      expect(svg?.getAttribute('height')).toBe('16')
      wrapper.unmount()
    })

    it('wraps onto extra rows when fewer columns fit', async () => {
      const wrapper = mount(HeatmapChart, {
        attachTo: document.body,
        props: {
          data,
          width: 80,
          container: {
            margin: spacing,
            padding: spacing,
            duration: 0,
          },
        } as any,
      })

      await flushRender()

      const cells = cellPaths(wrapper.element)
      expect(cells.length).toBe(data.length)
      const svg = wrapper.element.querySelector('svg')
      expect(Number(svg?.getAttribute('height'))).toBeGreaterThan(16)
      wrapper.unmount()
    })

    it('keeps calendar columns when numRows is set', async () => {
      const wrapper = mount(HeatmapChart, {
        attachTo: document.body,
        props: {
          data,
          numRows: 7,
          width: 320,
          container: {
            margin: spacing,
            padding: spacing,
            duration: 0,
          },
        } as any,
      })

      await flushRender()

      const cells = cellPaths(wrapper.element)
      expect(cells.length).toBe(data.length)
      expect(cells[0]?.getAttribute('d')).toContain('h10')
      expect(cells[0]?.getAttribute('d')).toContain('v10')
      const svg = wrapper.element.querySelector('svg')
      expect(svg?.getAttribute('width')).toBe('35')
      expect(svg?.getAttribute('height')).toBe('130')
      wrapper.unmount()
    })

    it('still uses the default cell size when only cellPadding is set', async () => {
      const wrapper = mount(HeatmapChart, {
        attachTo: document.body,
        props: {
          data,
          cellPadding: 4,
          width: 320,
          container: {
            margin: spacing,
            padding: spacing,
            duration: 0,
          },
        } as any,
      })

      await flushRender()

      const cells = cellPaths(wrapper.element)
      expect(cells.length).toBe(data.length)
      expect(cells[0]?.getAttribute('d')).toContain('h10')
      expect(cells[0]?.getAttribute('d')).toContain('v10')
      wrapper.unmount()
    })

    it('renders empty cells when value is null', async () => {
      const empty = [
        { id: '1', label: '一', value: 2 },
        { id: '2', label: '二', value: null },
        { id: '3', label: '三', value: 8 },
      ]
      const wrapper = mount(HeatmapChart, {
        attachTo: document.body,
        props: {
          data: empty,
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

      const cells = cellPaths(wrapper.element)
      expect(cells.length).toBe(empty.length)
      expect(cells.some((cell) => (cell.getAttribute('class') ?? '').includes('cell-empty'))).toBe(
        true,
      )
      wrapper.unmount()
    })

    it('renders default slot content inside the container', async () => {
      const wrapper = mount(HeatmapChart, {
        attachTo: document.body,
        props: {
          data,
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
      const wrapper = mount(HeatmapChart, {
        props: {
          data,
          width: 320,
          height: 180,
          container: {
            margin: spacing,
            padding: spacing,
          },
        } as any,
        attrs: { 'data-slot': 'activity-heatmap' },
      })

      expect(wrapper.attributes('data-slot')).toBe('activity-heatmap')
      wrapper.unmount()
    })
  })

  describe('given tooltipTemplate', () => {
    it('hides tooltip by default', async () => {
      const wrapper = mount(HeatmapChart, {
        attachTo: document.body,
        props: {
          data,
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
      wrapper.unmount()
    })

    it('renders tooltip when tooltipTemplate is set', async () => {
      const wrapper = mount(HeatmapChart, {
        attachTo: document.body,
        props: {
          data,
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
      wrapper.unmount()
    })
  })

  describe('given rowLabel', () => {
    it('renders row labels', async () => {
      const wrapper = mount(HeatmapChart, {
        attachTo: document.body,
        props: {
          data,
          numRows: 7,
          rowLabel: (row: number) => ['一', '二', '三', '四', '五', '六', '日'][row],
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

      const labels = [...wrapper.element.querySelectorAll('text')].map((node) => node.textContent)
      expect(labels).toContain('一')
      expect(labels).toContain('日')
      wrapper.unmount()
    })
  })

  describe('given theme', () => {
    it('registers default heatmap css vars onto html through the provider', async () => {
      const wrapper = mount({
        components: { ChartConfigProvider, HeatmapChart },
        setup: () => ({ data, spacing }),
        template: `
          <ChartConfigProvider>
            <HeatmapChart
              :data="data"
              :width="320"
              :height="180"
              :container="{ margin: spacing, padding: spacing, duration: 0 }"
            />
          </ChartConfigProvider>
        `,
      })

      await flushRender()

      const html = document.documentElement
      const root = wrapper.element.querySelector('[data-slot="heatmap-chart"]') as HTMLElement
      expect(html.style.getPropertyValue('--vis-heatmap-label-color')).toBe('var(--text-subtle)')
      expect(html.style.getPropertyValue('--vis-heatmap-color-1')).toBe('var(--success-4)')
      expect(html.style.getPropertyValue('--vis-heatmap-color-4')).toBe('var(--success-11)')
      expect(root.style.getPropertyValue('--vis-heatmap-label-color')).toBe('')
      wrapper.unmount()
    })

    it('lets theme override a default css var on the root', async () => {
      const wrapper = mount(HeatmapChart, {
        attachTo: document.body,
        props: {
          data,
          theme: { 'heatmap-color-1': 'var(--info-3)' },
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

      expect((wrapper.element as HTMLElement).style.getPropertyValue('--vis-heatmap-color-1')).toBe(
        'var(--info-3)',
      )
      wrapper.unmount()
    })
  })
})
