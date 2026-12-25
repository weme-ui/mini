import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import { useCardStyle } from './card.style'
import Card from './card.vue'

describe('card', () => {
  it('applies default orientation and size', () => {
    const ui = useCardStyle({})
    expect(ui.root()).toContain('flex')
    expect(ui.root()).toContain('text-default')
    expect(ui.root()).toContain('bg-card')
    expect(ui.root()).toContain('rounded-md')
    expect(ui.root()).toContain('flex-col')
    expect(ui.wrapper()).toContain('flex-(~ col)')
    expect(ui.header()).toContain('flex')
    expect(ui.header()).toContain('items-start')
    expect(ui.header()).toContain('px-lg')
    expect(ui.header()).toContain('pt-md')
    expect(ui.header()).toContain('gap-sm')
    expect(ui.icon()).toContain('text-subtle')
    expect(ui.icon()).toContain('size-4')
    expect(ui.icon()).toContain('my-0.5')
    expect(ui.headerContent()).toContain('flex-(~ 1 col)')
    expect(ui.title()).toContain('text-highlighted')
    expect(ui.title()).toContain('font-medium')
    expect(ui.title()).toContain('text-sm')
    expect(ui.description()).toContain('text-muted')
    expect(ui.description()).toContain('text-xs')
    expect(ui.content()).toContain('flex-1')
    expect(ui.content()).toContain('p-lg')
    expect(ui.content()).toContain('text-sm')
    expect(ui.footer()).toContain('flex-(~ y-center)')
    expect(ui.footer()).toContain('px-lg')
    expect(ui.footer()).toContain('pb-md')
    expect(ui.footer()).toContain('gap-sm')
    expect(ui.footer()).toContain('text-xs')
    expect(ui.root()).toBe(useCardStyle({ orientation: 'vertical', size: 'md' }).root())
  })

  it('applies size variants', () => {
    const sm = useCardStyle({ size: 'sm' })
    expect(sm.header()).toContain('px-md')
    expect(sm.header()).toContain('pt-md')
    expect(sm.icon()).toContain('size-3.5')
    expect(sm.title()).toContain('text-xs')
    expect(sm.content()).toContain('p-md')
    expect(sm.content()).toContain('text-xs')
    expect(sm.footer()).toContain('px-md')
    expect(sm.footer()).toContain('pb-md')
    expect(sm.footer()).toContain('text-xs')

    const lg = useCardStyle({ size: 'lg' })
    expect(lg.header()).toContain('px-xl')
    expect(lg.header()).toContain('pt-lg')
    expect(lg.icon()).toContain('size-4')
    expect(lg.title()).toContain('text-base')
    expect(lg.content()).toContain('p-xl')
    expect(lg.content()).toContain('text-base')
    expect(lg.footer()).toContain('px-xl')
    expect(lg.footer()).toContain('pb-lg')
    expect(lg.footer()).toContain('text-sm')
  })

  it('applies orientation variants', () => {
    expect(useCardStyle({ orientation: 'vertical' }).root()).toContain('flex-col')
    expect(useCardStyle({ orientation: 'horizontal' }).root()).toContain('flex-row')
    expect(useCardStyle({ orientation: 'horizontal' }).root()).not.toContain('flex-col')
  })

  describe('given a card with title and description', () => {
    it('renders a div, data-slot, copy, aria, default classes, and has no accessibility violations', async () => {
      const wrapper = mount(Card, {
        attachTo: document.body,
        props: { title: 'Team', description: 'People working on this project.' },
        slots: { content: 'Three members online.' },
      })

      expect(wrapper.element.tagName).toBe('DIV')
      expect(wrapper.attributes('data-slot')).toBe('card')
      expect(wrapper.attributes('aria-label')).toBe('Team')
      expect(wrapper.attributes('aria-description')).toBe('People working on this project.')
      expect(wrapper.get('h3').text()).toBe('Team')
      expect(wrapper.get('p').text()).toBe('People working on this project.')
      expect(wrapper.text()).toContain('Three members online.')
      expect(wrapper.classes()).toContain('bg-card')
      expect(wrapper.classes()).toContain('flex-col')
      expect(wrapper.get('h3').classes()).toContain('text-sm')
      expect(await axe(wrapper.element)).toHaveNoViolations()
      wrapper.unmount()
    })

    it('puts class on the root', () => {
      const wrapper = mount(Card, {
        props: { title: 'Team', class: 'is-extra' },
      })

      expect(wrapper.classes()).toContain('is-extra')
      wrapper.unmount()
    })

    it('applies size on the title and content', () => {
      const wrapper = mount(Card, {
        props: { title: 'Team', size: 'lg' },
        slots: { content: 'Three members online.' },
      })

      expect(wrapper.get('h3').classes()).toContain('text-base')
      expect(wrapper.html()).toContain('p-xl')
      wrapper.unmount()
    })

    it('applies horizontal orientation on the root', () => {
      const wrapper = mount(Card, {
        props: { title: 'Team', orientation: 'horizontal' },
      })

      expect(wrapper.classes()).toContain('flex-row')
      expect(wrapper.classes()).not.toContain('flex-col')
      wrapper.unmount()
    })
  })

  describe('given a card with icon', () => {
    it('renders an icon when title is present', () => {
      const wrapper = mount(Card, {
        props: { icon: 'ri:group-line', title: 'Team' },
      })

      expect(wrapper.find('[data-slot="icon"]').attributes('data-icon')).toBe('ri:group-line')
      wrapper.unmount()
    })

    it('does not render the header or icon without title, description, or header slot', () => {
      const wrapper = mount(Card, {
        props: { icon: 'ri:group-line' },
      })

      expect(wrapper.find('h3').exists()).toBe(false)
      expect(wrapper.find('[data-slot="icon"]').exists()).toBe(false)
      wrapper.unmount()
    })
  })

  describe('given card slots', () => {
    it('renders start, header, icon, title, description, actions, content, footer, and end slots', () => {
      const wrapper = mount(Card, {
        slots: {
          start: 'Start',
          header: 'Header slot',
          icon: 'Icon slot',
          title: 'Title slot',
          description: 'Description slot',
          actions: 'Actions',
          content: 'Body',
          footer: 'Footer',
          end: 'End',
        },
      })

      expect(wrapper.text()).toContain('Start')
      expect(wrapper.text()).toContain('Header slot')
      expect(wrapper.text()).toContain('Body')
      expect(wrapper.text()).toContain('Footer')
      expect(wrapper.text()).toContain('End')
      expect(wrapper.text()).not.toContain('Icon slot')
      expect(wrapper.text()).not.toContain('Title slot')
      expect(wrapper.text()).not.toContain('Description slot')
      expect(wrapper.text()).not.toContain('Actions')
      wrapper.unmount()
    })

    it('renders icon, title, description, and actions inside the default header', () => {
      const wrapper = mount(Card, {
        slots: {
          icon: 'Icon slot',
          title: 'Title slot',
          description: 'Description slot',
          actions: 'Actions',
          content: 'Body',
        },
      })

      expect(wrapper.text()).toContain('Icon slot')
      expect(wrapper.get('h3').text()).toBe('Title slot')
      expect(wrapper.get('p').text()).toBe('Description slot')
      expect(wrapper.text()).toContain('Actions')
      expect(wrapper.text()).toContain('Body')
      wrapper.unmount()
    })

    it('lets the default slot replace header, content, and footer', () => {
      const wrapper = mount(Card, {
        props: { title: 'Team', description: 'People working on this project.' },
        slots: {
          default: 'Custom body',
          start: 'Start',
          end: 'End',
          content: 'Body',
          footer: 'Footer',
        },
      })

      expect(wrapper.text()).toContain('Custom body')
      expect(wrapper.text()).toContain('Start')
      expect(wrapper.text()).toContain('End')
      expect(wrapper.find('h3').exists()).toBe(false)
      expect(wrapper.text()).not.toContain('Body')
      expect(wrapper.text()).not.toContain('Footer')
      wrapper.unmount()
    })
  })
})
