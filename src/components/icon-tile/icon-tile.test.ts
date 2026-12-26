import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import { useIconTileStyle } from './icon-tile.style'
import IconTile from './icon-tile.vue'

describe('icon-tile', () => {
  it('applies default variant, color, and size', () => {
    const ui = useIconTileStyle({})
    expect(ui.root()).toContain('relative')
    expect(ui.root()).toContain('rounded')
    expect(ui.root()).toContain('size-10')
    expect(ui.root()).toContain('bg-inverted')
    expect(ui.root()).toContain('text-inverted')
    expect(ui.icon()).toContain('size-4.5')
  })

  it('applies size variants', () => {
    expect(useIconTileStyle({ size: 'xs' }).root()).toContain('size-6')
    expect(useIconTileStyle({ size: 'xs' }).icon()).toContain('size-3')
    expect(useIconTileStyle({ size: 'sm' }).root()).toContain('size-8')
    expect(useIconTileStyle({ size: 'sm' }).icon()).toContain('size-4')
    expect(useIconTileStyle({ size: 'lg' }).root()).toContain('size-12')
    expect(useIconTileStyle({ size: 'lg' }).icon()).toContain('size-6')
    expect(useIconTileStyle({ size: 'xl' }).root()).toContain('size-14')
    expect(useIconTileStyle({ size: 'xl' }).icon()).toContain('size-7')
  })

  it('applies smaller icon sizes for the frame variant', () => {
    expect(useIconTileStyle({ variant: 'frame', size: 'xs' }).icon()).toContain('size-2')
    expect(useIconTileStyle({ variant: 'frame', size: 'sm' }).icon()).toContain('size-3')
    expect(useIconTileStyle({ variant: 'frame', size: 'md' }).icon()).toContain('size-4')
    expect(useIconTileStyle({ variant: 'frame', size: 'lg' }).icon()).toContain('size-5')
    expect(useIconTileStyle({ variant: 'frame', size: 'xl' }).icon()).toContain('size-6')
  })

  it('applies variant and color compound styles', () => {
    expect(useIconTileStyle({ variant: 'solid', color: 'accent' }).root()).toContain('box-accent')
    expect(useIconTileStyle({ variant: 'soft', color: 'default' }).root()).toContain('bg-muted')
    expect(useIconTileStyle({ variant: 'soft', color: 'error' }).root()).toContain('box-error-soft')
    expect(useIconTileStyle({ variant: 'outline', color: 'default' }).root()).toContain(
      'b-(~ elevated)',
    )
    expect(useIconTileStyle({ variant: 'outline', color: 'info' }).root()).toContain(
      'box-info-outline',
    )
    expect(useIconTileStyle({ variant: 'frame', color: 'default' }).root()).toContain('p-0.75')
    expect(useIconTileStyle({ variant: 'frame', color: 'success' }).root()).toContain(
      'box-success-frame',
    )
    expect(useIconTileStyle({ variant: 'inverted', color: 'default' }).root()).toContain(
      'bg-text-inverted',
    )
    expect(useIconTileStyle({ variant: 'inverted', color: 'warning' }).root()).toContain(
      'box-warning-inverted',
    )
  })

  describe('given a default icon tile', () => {
    it('renders data-slot, hidden root, and has no accessibility violations', async () => {
      const wrapper = mount(IconTile, {
        attachTo: document.body,
        props: { icon: 'ri:inbox-line' },
      })

      expect(wrapper.element.tagName).toBe('SPAN')
      expect(wrapper.attributes('data-slot')).toBe('icon-tile')
      expect(wrapper.attributes('aria-hidden')).toBe('true')
      expect(wrapper.find('[data-slot="icon"]').attributes('data-icon')).toBe('ri:inbox-line')
      expect(wrapper.find('[data-slot="icon"]').classes()).toContain('size-4.5')
      expect(wrapper.classes()).toContain('size-10')
      expect(await axe(wrapper.element)).toHaveNoViolations()
      wrapper.unmount()
    })

    it('renders the default slot instead of the icon prop', () => {
      const wrapper = mount(IconTile, {
        props: { icon: 'ri:inbox-line' },
        slots: { default: 'Inbox' },
      })

      expect(wrapper.text()).toContain('Inbox')
      expect(wrapper.find('[data-slot="icon"]').exists()).toBe(false)
      wrapper.unmount()
    })
  })
})
