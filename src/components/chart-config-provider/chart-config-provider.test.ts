import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import { nextTick } from 'vue'
import DonutChart from '../donut-chart/donut-chart.vue'
import ChartConfigProvider from './chart-config-provider.vue'

const html = document.documentElement

const defaultThemeKeys = [
  'font-family',
  'color0',
  'color1',
  'color2',
  'color3',
  'color4',
  'color5',
  'axis-tick-color',
  'axis-tick-label-color',
  'axis-grid-color',
  'crosshair-line-stroke-color',
  'tooltip-background-color',
  'tooltip-text-color',
  'tooltip-border-color',
  'tooltip-padding',
  'scatter-fill-color',
  'scatter-stroke-color',
  'scatter-stroke-width',
  'scatter-fill-opacity',
] as const

function clearChartThemeVars() {
  for (const key of defaultThemeKeys) {
    html.style.removeProperty(`--vis-${key}`)
  }
  html.style.removeProperty('--vis-donut-background-color')
  html.style.removeProperty('--vis-donut-central-label-text-color')
  html.style.removeProperty('--vis-donut-central-sub-label-text-color')
}

describe('chart-config-provider', () => {
  afterEach(() => {
    clearChartThemeVars()
  })

  describe('given a default chart config provider', () => {
    it('renders the default slot and has no accessibility violations', async () => {
      const wrapper = mount(ChartConfigProvider, {
        attachTo: document.body,
        slots: { default: '<button type="button">Save</button>' },
      })

      expect(wrapper.text()).toContain('Save')
      expect(await axe(wrapper.element)).toHaveNoViolations()
      wrapper.unmount()
    })

    it('writes default Unovis theme variables onto html', async () => {
      const wrapper = mount(ChartConfigProvider, {
        slots: { default: '<span>Chart</span>' },
      })
      await nextTick()

      expect(html.style.getPropertyValue('--vis-font-family')).toBe('var(--font-sans)')
      expect(html.style.getPropertyValue('--vis-color0')).toBe('var(--accent-9)')
      expect(html.style.getPropertyValue('--vis-color1')).toBe('var(--info-9)')
      expect(html.style.getPropertyValue('--vis-color2')).toBe('var(--warning-9)')
      expect(html.style.getPropertyValue('--vis-color3')).toBe('var(--error-9)')
      expect(html.style.getPropertyValue('--vis-color4')).toBe('var(--success-9)')
      expect(html.style.getPropertyValue('--vis-color5')).toBe('var(--neutral-9)')
      expect(html.style.getPropertyValue('--vis-axis-tick-color')).toBe('var(--neutral-4)')
      expect(html.style.getPropertyValue('--vis-axis-tick-label-color')).toBe('var(--text-muted)')
      expect(html.style.getPropertyValue('--vis-axis-grid-color')).toBe('var(--neutral-3)')
      expect(html.style.getPropertyValue('--vis-crosshair-line-stroke-color')).toBe(
        'var(--accent-7)',
      )
      expect(html.style.getPropertyValue('--vis-tooltip-background-color')).toBe('var(--neutral-2)')
      expect(html.style.getPropertyValue('--vis-tooltip-text-color')).toBe('var(--neutral-12)')
      expect(html.style.getPropertyValue('--vis-tooltip-border-color')).toBe('var(--neutral-3)')
      expect(html.style.getPropertyValue('--vis-tooltip-padding')).toBe('4px 10px')
      expect(html.style.getPropertyValue('--vis-scatter-fill-color')).toBe('var(--vis-color-main)')
      expect(html.style.getPropertyValue('--vis-scatter-stroke-color')).toBe('none')
      expect(html.style.getPropertyValue('--vis-scatter-stroke-width')).toBe('1px')
      expect(html.style.getPropertyValue('--vis-scatter-fill-opacity')).toBe('1')
      wrapper.unmount()
    })
  })

  describe('given a chart config provider with theme', () => {
    it('lets theme override a default and keeps the rest', async () => {
      const wrapper = mount(ChartConfigProvider, {
        props: { theme: { color0: 'var(--info-9)' } },
        slots: { default: '<span>Chart</span>' },
      })
      await nextTick()

      expect(html.style.getPropertyValue('--vis-color0')).toBe('var(--info-9)')
      expect(html.style.getPropertyValue('--vis-color1')).toBe('var(--info-9)')
      wrapper.unmount()
    })
  })

  describe('given a chart that registered its theme', () => {
    it('writes the registered donut defaults onto html', async () => {
      const wrapper = mount({
        components: { ChartConfigProvider, DonutChart },
        setup: () => ({
          data: [{ value: 42 }],
          spacing: { top: 0, bottom: 0, left: 0, right: 0 },
        }),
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
      await nextTick()
      await new Promise((resolve) => setTimeout(resolve, 0))

      expect(html.style.getPropertyValue('--vis-donut-background-color')).toBe('var(--bg-muted)')
      expect(html.style.getPropertyValue('--vis-color0')).toBe('var(--accent-9)')
      wrapper.unmount()
    })
  })
})
