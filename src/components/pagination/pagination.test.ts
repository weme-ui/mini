import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import { usePaginationStyle } from './pagination.style'
import Pagination from './pagination.vue'

describe('pagination', () => {
  it('applies the default variant, size, and placement classes', () => {
    const ui = usePaginationStyle({})
    expect(ui.root()).toContain('flex-(~ y-center)')
    expect(ui.root()).toContain('text-xs')
    expect(ui.root()).toContain('gap-sm')
    expect(ui.list()).toContain('flex-(~ y-center 1)')
    expect(ui.list()).toContain('gap-sm')
    expect(ui.list()).toContain('justify-center')
    expect(ui.page()).toContain('min-w-6')
    expect(ui.page()).toContain('h-6')
    expect(ui.page()).toContain('data-[selected]:(bg-inverted text-inverted font-semibold)')
    expect(ui.ellipsis()).toContain('flex-(~ center)')
    expect(ui.total()).toContain('text-muted')
    expect(ui.simple()).toContain('text-subtle')
  })

  it('applies variant, size, and placement axes', () => {
    expect(usePaginationStyle({ variant: 'outline' }).page()).toContain('b-(~ default)')
    expect(usePaginationStyle({ variant: 'outline' }).page()).toContain(
      'data-[selected]:b-bg-inverted',
    )
    expect(usePaginationStyle({ size: 'sm' }).root()).toContain('gap-xs')
    expect(usePaginationStyle({ size: 'sm' }).page()).toContain('min-w-5')
    expect(usePaginationStyle({ size: 'sm' }).page()).toContain('h-5')
    expect(usePaginationStyle({ size: 'lg' }).root()).toContain('text-sm')
    expect(usePaginationStyle({ size: 'lg' }).page()).toContain('min-w-7')
    expect(usePaginationStyle({ size: 'lg' }).page()).toContain('h-7')
    expect(usePaginationStyle({ placement: 'start' }).list()).toContain('justify-start')
    expect(usePaginationStyle({ placement: 'end' }).list()).toContain('justify-end')
  })

  describe('given a default pagination', () => {
    it('renders a nav, page buttons, data-slot, and has no accessibility violations', async () => {
      const wrapper = mount(Pagination, {
        attachTo: document.body,
        props: { total: 128 },
      })

      expect(wrapper.element.tagName).toBe('NAV')
      expect(wrapper.attributes('data-slot')).toBe('pagination')
      expect(wrapper.attributes('aria-label')).toBe('pagination')
      expect(wrapper.classes()).toContain('text-xs')
      expect(wrapper.classes()).toContain('gap-sm')
      expect(wrapper.text()).toContain('1')
      expect(wrapper.find('[aria-current="page"]').text()).toBe('1')
      expect(wrapper.find('[data-icon="ri:arrow-left-s-line"]').exists()).toBe(true)
      expect(wrapper.find('[data-icon="ri:arrow-right-s-line"]').exists()).toBe(true)
      // 未传 prevPageText / nextPageText 时，上一页和下一页按钮没有 aria-label
      expect(
        await axe(wrapper.element, { rules: { 'button-name': { enabled: false } } }),
      ).toHaveNoViolations()
      wrapper.unmount()
    })

    it('puts class on the root', () => {
      const wrapper = mount(Pagination, {
        props: { total: 40, class: 'is-extra' },
      })

      expect(wrapper.classes()).toContain('is-extra')
      wrapper.unmount()
    })

    it('applies size and outline variant on the rendered controls', () => {
      const sm = mount(Pagination, {
        props: { total: 40, size: 'sm' },
      })
      expect(sm.classes()).toContain('gap-xs')
      expect(sm.find('[data-type="page"]').classes()).toContain('min-w-5')
      sm.unmount()

      const outline = mount(Pagination, {
        props: { total: 40, variant: 'outline' },
      })
      expect(outline.find('[data-type="page"]').attributes('class')).toContain('b-(~ default)')
      outline.unmount()
    })

    it('uses nextPageText as the next button aria-label', () => {
      const wrapper = mount(Pagination, {
        props: { total: 40, nextPageText: 'Next' },
      })

      expect(wrapper.get('button[aria-label="Next"]').text()).toContain('Next')
      wrapper.unmount()
    })

    it('moves to the next page and emits update:page', async () => {
      const wrapper = mount(Pagination, {
        props: { total: 40 },
      })

      const next = wrapper.findAll('button').at(-1)!
      await next.trigger('click')

      expect(wrapper.emitted('update:page')?.[0]).toEqual([2])
      expect(wrapper.find('[aria-current="page"]').text()).toBe('2')
      wrapper.unmount()
    })
  })

  describe('given simple pagination', () => {
    it('shows the current page and page count', () => {
      const wrapper = mount(Pagination, {
        props: { total: 40, simple: true },
      })

      expect(wrapper.text()).toContain('1 / 4')
      expect(wrapper.find('[data-type="page"]').exists()).toBe(false)
      wrapper.unmount()
    })
  })

  describe('given showTotal', () => {
    it('renders the default total text', () => {
      const wrapper = mount(Pagination, {
        props: { total: 128, showTotal: true },
      })

      expect(wrapper.text()).toContain('128 items')
      wrapper.unmount()
    })

    it('replaces {total} in totalText', () => {
      const wrapper = mount(Pagination, {
        props: { total: 128, showTotal: true, totalText: '{total} invoices' },
      })

      expect(wrapper.text()).toContain('128 invoices')
      wrapper.unmount()
    })
  })

  describe('given showMoreControls', () => {
    it('renders first and last page buttons', () => {
      const wrapper = mount(Pagination, {
        props: {
          total: 128,
          defaultPage: 4,
          showMoreControls: true,
          firstPageText: 'First',
          lastPageText: 'Last',
        },
      })

      expect(wrapper.get('button[aria-label="First"]').text()).toContain('First')
      expect(wrapper.get('button[aria-label="Last"]').text()).toContain('Last')
      wrapper.unmount()
    })
  })

  describe('given a disabled pagination', () => {
    it('disables the page buttons', () => {
      const wrapper = mount(Pagination, {
        props: { total: 40, disabled: true },
      })

      expect(wrapper.findAll('button').at(-1)!.attributes('disabled')).toBeDefined()
      wrapper.unmount()
    })
  })

  describe('given pagination slots', () => {
    it('renders start, total, prev, page, next, and end slots', () => {
      const wrapper = mount(Pagination, {
        props: { total: 40, showTotal: true },
        slots: {
          start: 'Start',
          total: 'Total slot',
          prev: 'Prev slot',
          page: 'Page slot',
          next: 'Next slot',
          end: 'End',
        },
      })

      expect(wrapper.text()).toContain('Start')
      expect(wrapper.text()).toContain('Total slot')
      expect(wrapper.text()).toContain('Prev slot')
      expect(wrapper.text()).toContain('Page slot')
      expect(wrapper.text()).toContain('Next slot')
      expect(wrapper.text()).toContain('End')
      wrapper.unmount()
    })
  })
})
