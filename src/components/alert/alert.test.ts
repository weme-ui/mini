import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import { createMemoryHistory, createRouter } from 'vue-router'
import { useAlertStyle } from './alert.style'
import Alert from './alert.vue'

function createTestRouter() {
  return createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', component: { template: '<div />' } },
      { path: '/docs', component: { template: '<div />' } },
    ],
  })
}

async function mountAlert(options: Parameters<typeof mount<typeof Alert>>[1] = {}) {
  const router = createTestRouter()
  await router.push('/')
  await router.isReady()
  return mount(Alert, {
    ...options,
    global: {
      ...options.global,
      plugins: [router, ...(options.global?.plugins ?? [])],
    },
  })
}

describe('alert', () => {
  it('applies default slots', () => {
    const ui = useAlertStyle({})
    expect(ui.root()).toContain('relative')
    expect(ui.root()).toContain('p-lg')
    expect(ui.root()).toContain('rounded-md')
    expect(ui.wrapper()).toContain('flex')
    expect(ui.wrapper()).toContain('items-start')
    expect(ui.wrapper()).toContain('gap-sm')
    expect(ui.icon()).toContain('my-0.5')
    expect(ui.content()).toContain('gap-xs')
    expect(ui.title()).toContain('font-medium')
    expect(ui.title()).toContain('text-sm')
    expect(ui.description()).toContain('text-xs')
    expect(ui.description()).toContain('op-70')
    expect(ui.closeIcon()).toContain('size-4')
    expect(ui.external()).toContain('size-4')
  })

  it('applies variant and color axes', () => {
    expect(useAlertStyle({ variant: 'soft', color: 'default' }).root()).toContain('bg-muted')
    expect(useAlertStyle({ variant: 'soft', color: 'default' }).root()).toContain(
      'text-highlighted',
    )
    expect(useAlertStyle({ variant: 'outline', color: 'default' }).root()).toContain(
      'b-(~ default)',
    )
    expect(useAlertStyle({ variant: 'inverted', color: 'default' }).root()).toContain(
      'bg-text-inverted',
    )
    expect(useAlertStyle({ variant: 'soft', color: 'accent' }).root()).toContain('box-accent-soft')
    expect(useAlertStyle({ variant: 'outline', color: 'neutral' }).root()).toContain(
      'box-neutral-outline',
    )
    expect(useAlertStyle({ variant: 'inverted', color: 'info' }).root()).toContain(
      'box-info-inverted',
    )
    expect(useAlertStyle({ variant: 'soft', color: 'success' }).root()).toContain(
      'box-success-soft',
    )
    expect(useAlertStyle({ variant: 'outline', color: 'warning' }).root()).toContain(
      'box-warning-outline',
    )
    expect(useAlertStyle({ variant: 'inverted', color: 'error' }).root()).toContain(
      'box-error-inverted',
    )
  })

  describe('given an alert with title and description', () => {
    it('renders a div, data-slot, copy, aria, and has no accessibility violations', async () => {
      const wrapper = await mountAlert({
        attachTo: document.body,
        props: { title: 'Heads up', description: 'Something happened.' },
      })

      expect(wrapper.element.tagName).toBe('DIV')
      expect(wrapper.attributes('role')).toBe('alert')
      expect(wrapper.attributes('data-slot')).toBe('alert')
      expect(wrapper.get('h3').text()).toBe('Heads up')
      expect(wrapper.get('p').text()).toBe('Something happened.')
      expect(wrapper.attributes('aria-labelledby')).toBe(wrapper.get('h3').attributes('id'))
      expect(wrapper.attributes('aria-describedby')).toBe(wrapper.get('p').attributes('id'))
      expect(wrapper.classes()).toContain('relative')
      expect(wrapper.classes()).toContain('rounded-md')
      expect(wrapper.classes()).toContain('bg-muted')
      expect(wrapper.classes()).toContain('text-highlighted')
      expect(await axe(wrapper.element)).toHaveNoViolations()
      wrapper.unmount()
    })

    it('puts class on the root', async () => {
      const wrapper = await mountAlert({
        props: { title: 'Heads up', class: 'is-extra' },
      })

      expect(wrapper.classes()).toContain('is-extra')
      wrapper.unmount()
    })
  })

  describe('given an alert with status or icon', () => {
    it('maps status onto the default icon', async () => {
      const wrapper = await mountAlert({
        props: { status: 'success', title: 'Saved' },
      })

      expect(wrapper.find('[data-slot="icon"]').attributes('data-icon')).toBe(
        'ri:checkbox-circle-line',
      )
      wrapper.unmount()
    })

    it('renders a custom icon when status is absent', async () => {
      const wrapper = await mountAlert({
        props: { icon: 'ri:notification-line', title: 'Heads up' },
      })

      expect(wrapper.find('[data-slot="icon"]').attributes('data-icon')).toBe(
        'ri:notification-line',
      )
      wrapper.unmount()
    })

    it('maps status onto color and ignores the color prop', async () => {
      const wrapper = await mountAlert({
        props: { status: 'success', color: 'accent', title: 'Saved' },
      })

      expect(wrapper.classes()).toContain('box-success-soft')
      expect(wrapper.classes()).not.toContain('box-accent-soft')
      wrapper.unmount()
    })
  })

  describe('given a dismissible alert', () => {
    it('renders the close icon', async () => {
      const wrapper = await mountAlert({
        props: { title: 'Heads up', dismissible: true },
      })

      const icons = wrapper.findAll('[data-slot="icon"]')
      expect(icons.some((icon) => icon.attributes('data-icon') === 'ri:close-line')).toBe(true)
      expect(wrapper.get('[aria-label="Close"]').element.tagName).toBe('DIV')
      wrapper.unmount()
    })

    it('hides the alert and emits close', async () => {
      const wrapper = await mountAlert({
        attachTo: document.body,
        props: { title: 'Heads up', dismissible: true },
      })

      await wrapper.get('[aria-label="Close"]').trigger('click')

      expect(wrapper.emitted('close')).toHaveLength(1)
      expect(wrapper.find('[data-slot="alert"]').exists()).toBe(false)
      wrapper.unmount()
    })

    it('renders the close node as a button when the close slot is provided', async () => {
      const wrapper = await mountAlert({
        props: { title: 'Heads up', dismissible: true },
        slots: { close: 'Close slot' },
      })

      expect(wrapper.get('[aria-label="Close"]').element.tagName).toBe('BUTTON')
      wrapper.unmount()
    })
  })

  describe('given an alert with to', () => {
    it('renders LinkOverlay', async () => {
      const wrapper = await mountAlert({
        props: { title: 'Docs', to: '/docs', target: '_blank', rel: 'noreferrer' },
      })

      const overlay = wrapper.find('[data-slot="link-overlay"]')
      expect(overlay.exists()).toBe(true)
      expect(overlay.element.tagName).toBe('A')
      expect(overlay.attributes('href')).toBe('/docs')
      expect(overlay.attributes('target')).toBe('_blank')
      expect(overlay.attributes('rel')).toBe('noreferrer')
      wrapper.unmount()
    })

    it('renders the external icon for an http link', async () => {
      const wrapper = await mountAlert({
        props: { title: 'External', to: 'https://example.com' },
      })

      const icons = wrapper.findAll('[data-slot="icon"]')
      expect(icons.some((icon) => icon.attributes('data-icon') === 'ri:external-link-line')).toBe(
        true,
      )
      wrapper.unmount()
    })
  })

  describe('given alert slots', () => {
    it('renders start, icon, title, description, actions, close, and end slots', async () => {
      const wrapper = await mountAlert({
        props: { dismissible: true },
        slots: {
          start: 'Start',
          icon: 'Icon slot',
          title: 'Title slot',
          description: 'Description slot',
          actions: 'Actions',
          close: 'Close slot',
          end: 'End',
        },
      })

      expect(wrapper.text()).toContain('Start')
      expect(wrapper.text()).toContain('Icon slot')
      expect(wrapper.get('h3').text()).toBe('Title slot')
      expect(wrapper.get('p').text()).toBe('Description slot')
      expect(wrapper.text()).toContain('Actions')
      expect(wrapper.text()).toContain('Close slot')
      expect(wrapper.text()).toContain('End')
      wrapper.unmount()
    })

    it('lets the default slot replace icon, content, actions, and close', async () => {
      const wrapper = await mountAlert({
        props: { title: 'Heads up', description: 'Something happened.', dismissible: true },
        slots: {
          default: 'Custom body',
          start: 'Start',
          end: 'End',
        },
      })

      expect(wrapper.text()).toContain('Custom body')
      expect(wrapper.text()).toContain('Start')
      expect(wrapper.text()).toContain('End')
      expect(wrapper.find('h3').exists()).toBe(false)
      wrapper.unmount()
    })
  })
})
