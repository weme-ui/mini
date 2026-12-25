import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import { useEmptyStyle } from './empty.style'
import Empty from './empty.vue'

describe('empty', () => {
  it('applies default size', () => {
    const ui = useEmptyStyle({})
    expect(ui.root()).toContain('text-sm')
    expect(ui.root()).toContain('py-lg')
    expect(ui.root()).toContain('gap-md')
    expect(ui.header()).toContain('gap-xs')
    expect(ui.media()).toContain('py-sm')
    expect(ui.title()).toContain('text-highlighted')
    expect(ui.description()).toContain('text-muted')
    expect(ui.description()).toContain('text-xs')
    expect(ui.content()).toContain('text-subtle')
    expect(ui.content()).toContain('pt-md')
  })

  it('applies size variants', () => {
    const sm = useEmptyStyle({ size: 'sm' })
    expect(sm.root()).toContain('text-xs')
    expect(sm.root()).toContain('py-md')
    expect(sm.root()).toContain('gap-sm')
    expect(sm.header()).toContain('gap-xs')
    expect(sm.media()).toContain('py-xs')
    expect(sm.content()).toContain('pt-sm')

    const lg = useEmptyStyle({ size: 'lg' })
    expect(lg.root()).toContain('text-base')
    expect(lg.root()).toContain('py-xl')
    expect(lg.root()).toContain('gap-lg')
    expect(lg.header()).toContain('gap-xs')
    expect(lg.media()).toContain('py-sm')
    expect(lg.description()).toContain('text-sm')
    expect(lg.content()).toContain('pt-lg')
  })

  describe('given an empty state with title and description', () => {
    it('renders a div, data-slot, copy, and has no accessibility violations', async () => {
      const wrapper = mount(Empty, {
        attachTo: document.body,
        props: { title: 'No items', description: 'Nothing here yet.' },
      })

      expect(wrapper.element.tagName).toBe('DIV')
      expect(wrapper.attributes('data-slot')).toBe('empty')
      expect(wrapper.get('h3').text()).toBe('No items')
      expect(wrapper.get('p').text()).toBe('Nothing here yet.')
      expect(wrapper.classes()).toContain('text-sm')
      expect(wrapper.classes()).toContain('py-lg')
      expect(await axe(wrapper.element)).toHaveNoViolations()
      wrapper.unmount()
    })

    it('puts class on the root', () => {
      const wrapper = mount(Empty, {
        props: { title: 'No items', class: 'is-extra' },
      })

      expect(wrapper.classes()).toContain('is-extra')
      wrapper.unmount()
    })

    it('applies size on the root', () => {
      const wrapper = mount(Empty, {
        props: { title: 'No items', size: 'lg' },
      })

      expect(wrapper.classes()).toContain('text-base')
      expect(wrapper.classes()).toContain('py-xl')
      wrapper.unmount()
    })
  })

  describe('given an empty state with icon', () => {
    it('renders an icon tile for a string icon', () => {
      const wrapper = mount(Empty, {
        props: { icon: 'ri:inbox-line', title: 'No items' },
      })

      const tile = wrapper.find('[data-slot="icon-tile"]')
      expect(tile.exists()).toBe(true)
      expect(tile.classes()).toContain('rounded-full')
      expect(wrapper.find('[data-slot="icon"]').attributes('data-icon')).toBe('ri:inbox-line')
      wrapper.unmount()
    })

    it('maps empty size onto the icon tile', () => {
      const sm = mount(Empty, {
        props: { icon: 'ri:inbox-line', size: 'sm', title: 'No items' },
      })
      expect(sm.find('[data-slot="icon-tile"]').classes()).toContain('size-10')
      sm.unmount()

      const md = mount(Empty, {
        props: { icon: 'ri:inbox-line', size: 'md', title: 'No items' },
      })
      expect(md.find('[data-slot="icon-tile"]').classes()).toContain('size-12')
      md.unmount()

      const lg = mount(Empty, {
        props: { icon: 'ri:inbox-line', size: 'lg', title: 'No items' },
      })
      expect(lg.find('[data-slot="icon-tile"]').classes()).toContain('size-14')
      lg.unmount()
    })
  })

  describe('given empty slots', () => {
    it('renders media, title, description, and default slots', () => {
      const wrapper = mount(Empty, {
        slots: {
          media: 'Media',
          title: 'Title slot',
          description: 'Description slot',
          default: 'Action',
        },
      })

      expect(wrapper.text()).toContain('Media')
      expect(wrapper.text()).toContain('Title slot')
      expect(wrapper.text()).toContain('Description slot')
      expect(wrapper.text()).toContain('Action')
      wrapper.unmount()
    })

    it('lets the media slot replace the icon', () => {
      const wrapper = mount(Empty, {
        props: { icon: 'ri:inbox-line', title: 'No items' },
        slots: { media: 'Custom media' },
      })

      expect(wrapper.text()).toContain('Custom media')
      expect(wrapper.find('[data-slot="icon-tile"]').exists()).toBe(false)
      wrapper.unmount()
    })
  })
})
