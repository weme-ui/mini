import { mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import { nextTick } from 'vue'
import ThemeProvider from './theme-provider.vue'

const html = document.documentElement

function resetThemeDom() {
  localStorage.removeItem('weme-theme-preferences')
  html.classList.remove('dark')
  html.removeAttribute('data-theme')
  html.removeAttribute('data-radius')
  html.removeAttribute('data-scaling')
  for (let i = 1; i <= 12; i++) {
    html.style.removeProperty(`--custom-accent-${i}`)
    html.style.removeProperty(`--custom-neutral-${i}`)
  }
}

describe('theme-provider', () => {
  beforeEach(() => {
    resetThemeDom()
  })

  afterEach(() => {
    resetThemeDom()
  })

  describe('given a default theme provider', () => {
    it('renders the default slot and has no accessibility violations', async () => {
      const wrapper = mount(ThemeProvider, {
        attachTo: document.body,
        slots: { default: '<button type="button">Save</button>' },
      })

      expect(wrapper.text()).toContain('Save')
      expect(await axe(wrapper.element)).toHaveNoViolations()
      wrapper.unmount()
    })

    it('writes the current theme attributes onto html', async () => {
      const wrapper = mount(ThemeProvider, {
        slots: { default: '<span>Save</span>' },
      })
      await nextTick()

      expect(html.getAttribute('data-theme')).toBe('default')
      expect(html.getAttribute('data-radius')).toBe('md')
      expect(html.getAttribute('data-scaling')).toBe('100%')
      wrapper.unmount()
    })

    it('applies theme from props on mount', async () => {
      const wrapper = mount(ThemeProvider, {
        props: { theme: 'mini' },
        slots: { default: '<span>Save</span>' },
      })
      await nextTick()

      expect(html.getAttribute('data-theme')).toBe('mini')
      wrapper.unmount()
    })
  })

  describe('given a theme provider whose props change', () => {
    it('applies mode, theme, radius, scaling, accent, and neutral', async () => {
      const wrapper = mount(ThemeProvider, {
        props: {
          theme: 'default',
          mode: 'light',
          radius: 'md',
          scaling: '100%',
          accent: 'default',
          neutral: 'default',
        },
        slots: { default: '<span>Save</span>' },
      })
      await nextTick()

      await wrapper.setProps({
        theme: 'mini',
        mode: 'dark',
        radius: 'lg',
        scaling: '110%',
        accent: 'puerto',
        neutral: 'iron',
      })
      await nextTick()

      expect(html.classList.contains('dark')).toBe(true)
      expect(html.getAttribute('data-theme')).toBe('mini')
      expect(html.getAttribute('data-radius')).toBe('lg')
      expect(html.getAttribute('data-scaling')).toBe('110%')
      expect(html.style.getPropertyValue('--custom-accent-1')).toBe('var(--puerto-1)')
      expect(html.style.getPropertyValue('--custom-neutral-12')).toBe('var(--iron-12)')
      wrapper.unmount()
    })

    it('falls back when theme, mode, radius, scaling, accent, and neutral are cleared', async () => {
      const wrapper = mount(ThemeProvider, {
        props: {
          theme: 'default',
          mode: 'light',
          radius: 'md',
          scaling: '100%',
          accent: 'default',
          neutral: 'default',
        },
        slots: { default: '<span>Save</span>' },
      })
      await nextTick()

      await wrapper.setProps({
        theme: 'mini',
        mode: 'dark',
        radius: 'lg',
        scaling: '110%',
        accent: 'puerto',
        neutral: 'iron',
      })
      await nextTick()

      expect(html.getAttribute('data-theme')).toBe('mini')

      await wrapper.setProps({
        theme: undefined,
        mode: undefined,
        radius: undefined,
        scaling: undefined,
        accent: undefined,
        neutral: undefined,
      })
      await nextTick()

      expect(html.getAttribute('data-theme')).toBe('default')
      expect(html.getAttribute('data-radius')).toBe('default')
      expect(html.getAttribute('data-scaling')).toBe('default')
      wrapper.unmount()
    })
  })
})
