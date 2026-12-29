import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import { h } from 'vue'
import { createMemoryHistory, createRouter } from 'vue-router'
import ItemCard from '../item-card/item-card.vue'
import { useItemCardGroupStyle } from './item-card-group.style'
import ItemCardGroup from './item-card-group.vue'

function createTestRouter() {
  return createRouter({
    history: createMemoryHistory(),
    routes: [{ path: '/:pathMatch(.*)*', component: { template: '<div />' } }],
  })
}

describe('item-card-group', () => {
  it('applies default slot classes', () => {
    const ui = useItemCardGroupStyle({})
    expect(ui.root()).toContain('rounded-lg')
    expect(ui.root()).toContain('overflow-hidden')
    expect(ui.header()).toContain('flex-(~ y-center)')
    expect(ui.header()).toContain('justify-between')
    expect(ui.title()).toContain('font-semibold')
    expect(ui.description()).toContain('text-(xs muted)')
    expect(ui.itemMedia()).toContain('rounded-lg')
  })

  it('applies variant slots', () => {
    const list = useItemCardGroupStyle({ variant: 'list' })
    expect(list.list()).toContain('flex-(~ col)')
    expect(list.list()).toContain('gradient-border-vertical')
    expect(list.list()).toContain('gradient-content-(item-card-group-bg item-card-group-opacity)')
    expect(list.item()).toContain('rounded-none')
    expect(list.item()).toContain('not-last:(b-b b-b-item-card-group-border)')

    const grid = useItemCardGroupStyle({ variant: 'grid' })
    expect(grid.list()).toContain('grid')
    expect(grid.list()).toContain('grid-cols-2')
    expect(grid.list()).toContain('gap-md')
    expect(grid.item()).toContain('gradient-border-vertical')
    expect(grid.item()).toContain('gradient-content-(item-card-group-bg item-card-group-opacity)')
  })

  it('applies clickable hover classes', () => {
    expect(useItemCardGroupStyle({ variant: 'list', clickable: true }).item()).toContain(
      'hover:bg-item-card-group-hover/80',
    )
    expect(useItemCardGroupStyle({ variant: 'grid', clickable: true }).item()).toContain(
      'hover:gradient-content-item-card-group-hover',
    )
  })

  describe('given an item card group with title and children', () => {
    it('renders a div, data-slot, list items, and has no accessibility violations', async () => {
      const wrapper = mount(ItemCardGroup, {
        attachTo: document.body,
        props: { title: '待收款', description: '本周到期的发票' },
        slots: {
          default: () => [
            h(ItemCard, { title: 'INV-2048', description: '林晨' }),
            h(ItemCard, { title: 'INV-2049', description: '周宁' }),
          ],
        },
      })

      expect(wrapper.element.tagName).toBe('DIV')
      expect(wrapper.attributes('data-slot')).toBe('item-card-group')
      expect(wrapper.get('h2').text()).toBe('待收款')
      expect(wrapper.get('p').text()).toBe('本周到期的发票')
      expect(wrapper.get('ul').attributes('class')).toContain('flex-(~ col)')
      expect(wrapper.findAll('li')).toHaveLength(2)
      expect(wrapper.findAll('[data-slot="item-card"]')).toHaveLength(2)
      expect(wrapper.text()).toContain('INV-2048')
      expect(wrapper.text()).toContain('INV-2049')
      expect(await axe(wrapper.element)).toHaveNoViolations()
      wrapper.unmount()
    })

    it('puts class on the root', () => {
      const wrapper = mount(ItemCardGroup, {
        props: { class: 'is-extra' },
        slots: {
          default: () => [h(ItemCard, { title: 'INV-2048' })],
        },
      })

      expect(wrapper.classes()).toContain('is-extra')
      wrapper.unmount()
    })

    it('applies the grid variant on the list', () => {
      const wrapper = mount(ItemCardGroup, {
        props: { variant: 'grid', title: '账户' },
        slots: {
          default: () => [h(ItemCard, { title: '对公账户' })],
        },
      })

      expect(wrapper.get('ul').classes()).toContain('grid-cols-2')
      wrapper.unmount()
    })

    it('sets child cards to ghost list items and applies clickable styles when to is set', () => {
      const router = createTestRouter()
      const wrapper = mount(ItemCardGroup, {
        global: { plugins: [router] },
        slots: {
          default: () => [
            h(ItemCard, { title: 'INV-2048', to: '/invoices/2048' }),
            h(ItemCard, { title: 'INV-2049' }),
          ],
        },
      })

      const items = wrapper.findAll('[data-slot="item-card"]')
      expect(items[0]?.element.tagName).toBe('LI')
      expect(items[0]?.attributes('class')).toContain('rounded-none')
      expect(items[0]?.attributes('class')).toContain('hover:bg-item-card-group-hover/80')
      expect(items[1]?.attributes('class')).not.toContain('hover:bg-item-card-group-hover/80')
      wrapper.unmount()
    })
  })

  describe('given item card group slots', () => {
    it('renders header, title, and description slots', () => {
      const wrapper = mount(ItemCardGroup, {
        props: { title: '待收款' },
        slots: {
          header: 'Header slot',
          default: () => [h(ItemCard, { title: 'INV-2048' })],
        },
      })

      expect(wrapper.text()).toContain('Header slot')
      wrapper.unmount()
    })

    it('lets title and description slots replace the props', () => {
      const wrapper = mount(ItemCardGroup, {
        props: { title: '待收款', description: '本周到期的发票' },
        slots: {
          title: 'Title slot',
          description: 'Description slot',
          default: () => [h(ItemCard, { title: 'INV-2048' })],
        },
      })

      expect(wrapper.get('h2').text()).toBe('Title slot')
      expect(wrapper.get('p').text()).toBe('Description slot')
      wrapper.unmount()
    })
  })
})
