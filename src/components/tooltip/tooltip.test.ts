import { flushPromises, mount } from '@vue/test-utils'
import { TooltipProvider } from 'reka-ui'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import { defineComponent, h, nextTick } from 'vue'
import { useTooltipStyle } from './tooltip.style'
import Tooltip from './tooltip.vue'

const Host = defineComponent({
  props: {
    tooltipProps: { type: Object, default: () => ({}) },
  },
  setup(props, { slots }) {
    return () =>
      h(TooltipProvider, { delayDuration: 0 }, () =>
        h(Tooltip, props.tooltipProps as any, {
          default: () => slots.default?.() ?? 'Hint',
          content: slots.content,
        }),
      )
  },
})

function tooltipEl() {
  return document.body.querySelector('[role="tooltip"]')
}

async function settle() {
  await nextTick()
  await flushPromises()
  await nextTick()
}

describe('tooltip', () => {
  it('applies default slot classes', () => {
    const ui = useTooltipStyle({})
    expect(ui.base()).toContain('focus-visible:outline-accent')
    expect(ui.icon()).toContain('size-4')
    expect(ui.content()).toContain('bg-tooltip/85')
    expect(ui.content()).toContain('z-toast')
    expect(ui.content()).toContain('animate-pop-in')
    expect(ui.arrow()).toContain('fill-tooltip/85')
  })

  it('spins the icon when loading', () => {
    expect(useTooltipStyle({ loading: true }).icon()).toContain('animate-spin')
    expect(useTooltipStyle({}).icon()).not.toContain('animate-spin')
  })

  describe('given a tooltip', () => {
    it('renders a trigger and has no accessibility violations', async () => {
      const wrapper = mount(Host, {
        attachTo: document.body,
        props: { tooltipProps: { content: 'Copy invoice number' } },
        slots: { default: 'INV-2048' },
      })

      const trigger = wrapper.get('button')
      expect(trigger.text()).toContain('INV-2048')
      expect(trigger.attributes('data-state')).toBe('closed')
      expect(await axe(wrapper.element)).toHaveNoViolations()
      wrapper.unmount()
    })

    it('opens content when defaultOpen is true', async () => {
      const wrapper = mount(Host, {
        attachTo: document.body,
        props: {
          tooltipProps: { defaultOpen: true, content: 'Copy invoice number' },
        },
        slots: { default: 'INV-2048' },
      })

      await settle()

      const content = tooltipEl()
      expect(content).not.toBeNull()
      expect(content?.textContent).toContain('Copy invoice number')
      expect(wrapper.get('button').attributes('aria-describedby')).toBeTruthy()
      wrapper.unmount()
    })

    it('opens content on trigger focus', async () => {
      const wrapper = mount(Host, {
        attachTo: document.body,
        props: { tooltipProps: { content: 'Copy invoice number', delayDuration: 0 } },
        slots: { default: 'INV-2048' },
      })

      await wrapper.get('button').trigger('focus')
      await settle()

      expect(tooltipEl()?.textContent).toContain('Copy invoice number')
      wrapper.unmount()
    })

    it('renders the content slot instead of the content prop', async () => {
      const wrapper = mount(Host, {
        attachTo: document.body,
        props: { tooltipProps: { defaultOpen: true, content: 'From prop' } },
        slots: { default: 'INV-2048', content: 'From slot' },
      })

      await settle()

      expect(tooltipEl()?.textContent).toContain('From slot')
      expect(tooltipEl()?.textContent).not.toContain('From prop')
      wrapper.unmount()
    })

    it('renders an icon before the content', async () => {
      const wrapper = mount(Host, {
        attachTo: document.body,
        props: {
          tooltipProps: {
            defaultOpen: true,
            icon: 'ri:file-copy-line',
            content: 'Copy invoice number',
          },
        },
        slots: { default: 'Copy' },
      })

      await settle()

      const icon = document.body.querySelector('[data-slot="icon"]')
      expect(icon).not.toBeNull()
      expect(icon?.getAttribute('data-icon')).toBe('ri:file-copy-line')
      wrapper.unmount()
    })

    it('renders the loading icon instead of icon', async () => {
      const wrapper = mount(Host, {
        attachTo: document.body,
        props: {
          tooltipProps: {
            defaultOpen: true,
            loading: true,
            icon: 'ri:file-copy-line',
            content: 'Saving invoice',
          },
        },
        slots: { default: 'Save' },
      })

      await settle()

      const icon = document.body.querySelector('[data-slot="icon"]')
      expect(icon?.getAttribute('data-icon')).toBe('ri:loader-line')
      expect(icon?.className).toContain('animate-spin')
      wrapper.unmount()
    })

    it('puts class on the trigger', () => {
      const wrapper = mount(Host, {
        props: { tooltipProps: { class: 'is-extra', content: 'Hint' } },
        slots: { default: 'Hint' },
      })

      expect(wrapper.get('button').classes()).toContain('is-extra')
      wrapper.unmount()
    })

    it('does not open when disabled', async () => {
      const wrapper = mount(Host, {
        attachTo: document.body,
        props: {
          tooltipProps: { disabled: true, content: 'You cannot edit this invoice' },
        },
        slots: { default: 'Locked' },
      })

      await wrapper.get('button').trigger('focus')
      await settle()

      expect(tooltipEl()).toBeNull()
      wrapper.unmount()
    })
  })
})
